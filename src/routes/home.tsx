import { resolveExpertPhoto } from "@/lib/expert-photo";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { friendlyError } from "@/lib/friendly-error";
import { Inbox, MapPin, Loader2, Wallet, History, Award, LifeBuoy, Clock, X, AlertTriangle, Bike } from "lucide-react";
import badiyosBlue from "@/assets/badiyos-wordmark-blue.png.asset.json";
import { supabase } from "@/integrations/supabase/client";
import { useExpert, useExpertSession, initials, formatINR } from "@/lib/expert-client";
import {
  haversineKm,
  startNotificationLoop,
  stopAllNotificationLoops,
  useExpertLocationTracking,
  isLocationBlockedError,
  type Coords,
} from "@/lib/broadcast";
import {
  openAppLocationSettings,
  checkBackgroundLocation,
  isDeviceLocationEnabled,
  openDeviceLocationSettings,
  promptEnableDeviceLocation,
  startBackgroundAvailabilityService,
  stopBackgroundAvailabilityService,
} from "@/lib/background-location";
import { initExpertPush } from "@/lib/push";
import { getAlertSetupStatus, shouldPromptAlertSetup, markAlertSetupPrompted } from "@/lib/alert-setup";
import {
  useCourierSkill,
  useActiveCourierOrder,
  useCourierOffers,
  useCourierOfferRealtime,
  type CourierOffer,
} from "@/lib/courier";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { useT } from "@/lib/i18n";
import { Tr } from "@/lib/translate-text";
import { TravelBadge } from "@/lib/travel-fee";
import { PullToRefresh } from "@/components/pull-to-refresh";
import { SwipeToDismiss } from "@/components/swipe-to-dismiss";
import { hapticImpact, hapticNotification } from "@/lib/haptics";
import { serviceTitle } from "@/lib/service-pricing";
import { useServiceSchedule, isBookingQueueable } from "@/lib/service-hours";
import { SlotChip } from "@/components/slot-chip";
import { slotSortKey } from "@/lib/slot-label";
import { SlotReminder } from "@/components/slot-reminder";
import { SolarSize } from "@/components/solar-size";
import { expandSolarSkills } from "@/lib/solar-booking";



export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Dashboard — badiyos Expert" },
      { name: "description", content: "Go online and receive bookings." },
      { property: "og:title", content: "Dashboard — badiyos Expert" },
      { property: "og:description", content: "Manage availability and service booking offers, including Clean Solar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomeDashboard,
});

type BroadcastBooking = {
  id: string;
  status: string;
  service_category_id?: string | null;
  service_duration_minutes: number | null;
  service_label?: string | null;
  solar_system_kw?: number | null;
  scheduled_time_slot: string | null;
  scheduled_date?: string | null;
  slot_type: string | null;
  address_id: string | null;
  booking_lat: number | null;
  booking_lng: number | null;
  assigned_expert_id: string | null;
  created_at?: string | null;
  deleted_at?: string | null;
  dispatch_exhausted_at?: string | null;
  travel_fee?: number | null;
  travel_expert_share_pct?: number | null;
};

// Only bookings created within this window are treated as live broadcasts.
// Prevents stale/undelivered rows from popping up when an expert goes online.
const BROADCAST_MAX_AGE_MS = 30 * 60_000;


type BroadcastCandidate = {
  booking: BroadcastBooking;
  address: { full_address: string | null; area: string | null; city: string | null } | null;
  distanceKm: number;
  soundHandle: { stop: () => void };
  /** Deprioritized by the expert — stays in the list, sorted to the bottom. */
  dismissed: boolean;
  addedAt: number;
};


function HomeDashboard() {
  const { loading, userId } = useExpertSession();
  const { data: expert } = useExpert(userId);
  const qc = useQueryClient();
  const navigate = useNavigate();
  const t = useT();

  useEffect(() => {
    if (!userId) return;
    void initExpertPush((opts) => navigate(opts as Parameters<typeof navigate>[0]));
  }, [userId, navigate]);

  // One-time "Allow full-screen alerts" / DND access screen (native Android only).
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    void getAlertSetupStatus().then((s) => {
      if (!cancelled && shouldPromptAlertSetup(s)) {
        markAlertSetupPrompted();
        navigate({ to: "/battery-guide" });
      }
    });
    return () => { cancelled = true; };
  }, [userId, navigate]);

  const online = !!expert?.is_online;
  const isBusy = !!expert?.is_busy;
  // Approved service categories for this expert. Orders from any other
  // category must never be offered (no card, no alert sound).
  const approvedSkills = useQuery({
    queryKey: ["approved-skill-categories", expert?.id],
    enabled: !!expert?.id,
    queryFn: async () => {
      if (!expert?.id) return [];
      const [{ data, error }, { data: solarCategories, error: categoryError }] = await Promise.all([
        supabase.from("partner_skills").select("service_category_id").eq("expert_id", expert.id).eq("status", "approved"),
        supabase.from("service_categories").select("id,slug").like("slug", "solar-cleaning%"),
      ]);
      if (error) throw error;
      if (categoryError) throw categoryError;
      const approved = (data ?? [])
        .map((r) => r.service_category_id)
        .filter((id): id is string => !!id);
      return expandSolarSkills(approved, solarCategories ?? []);
    },
  });
  const approvedSkillIds = useMemo(
    () => new Set(approvedSkills.data ?? []),
    [approvedSkills.data],
  );
  const skillsLoaded = approvedSkills.data !== undefined;
  const needsSkillSetup = approvedSkills.data?.length === 0;
  // Courier tab only shows once the rider's courier skill is approved.
  const courierSkill = useCourierSkill(expert?.id);
  const courierEnabled = courierSkill.data === true;
  const activeCourier = useActiveCourierOrder(courierEnabled ? expert?.id : null);

  // Read-only service hours (owned by the Customer App). Used for the
  // "closing soon / closed" banner and advance-booking queue window.
  const cleanSchedule = useServiceSchedule("clean", !!expert?.id);
  const courierSchedule = useServiceSchedule("courier", !!expert?.id && courierEnabled);
  const leadHoursRef = useRef(2);
  useEffect(() => {
    leadHoursRef.current = Number(cleanSchedule.data?.advance_lead_hours ?? 2) || 2;
  }, [cleanSchedule.data?.advance_lead_hours]);

  // Working hours live on the Schedule screen (Profile → My working hours).
  // The Home dashboard deliberately shows no timing card above the toggle.
  void courierSchedule;

  // Courier delivery offers show on Home exactly like normal booking requests:
  // live list, ringing alert and Accept / Reject.
  const courierOffersEnabled = courierEnabled && online && !activeCourier.data;
  const courierOffersQ = useCourierOffers(courierOffersEnabled);
  useCourierOfferRealtime(expert?.id, courierEnabled);
  const courierOffers = useMemo(
    () => (courierOffersEnabled ? (courierOffersQ.data ?? []) : []),
    [courierOffersEnabled, courierOffersQ.data],
  );
  const courierOfferCount = courierOffers.length;

  // 1s tick so each offer's countdown stays live.
  const [offerTick, setOfferTick] = useState(0);
  useEffect(() => {
    if (courierOfferCount === 0) return;
    const id = window.setInterval(() => setOfferTick((n) => n + 1), 1_000);
    return () => window.clearInterval(id);
  }, [courierOfferCount]);

  // Ring continuously while at least one delivery offer is still live (not expired).
  const liveCourierOffers = useMemo(
    () => courierOffers.filter((o) => new Date(o.expires_at).getTime() > Date.now()).length,
    // offerTick keeps this in sync as offers count down to expiry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [courierOffers, offerTick],
  );
  const courierSoundRef = useRef<{ stop: () => void } | null>(null);
  useEffect(() => {
    if (liveCourierOffers > 0 && !courierSoundRef.current) {
      courierSoundRef.current = startNotificationLoop();
      hapticNotification("warning");
    } else if (liveCourierOffers === 0 && courierSoundRef.current) {
      courierSoundRef.current.stop();
      courierSoundRef.current = null;
    }
  }, [liveCourierOffers]);
  useEffect(
    () => () => {
      courierSoundRef.current?.stop();
      courierSoundRef.current = null;
    },
    [],
  );

  const respondCourier = useMutation({
    mutationFn: async ({ offer, accept }: { offer: CourierOffer; accept: boolean }) => {
      const { data, error } = await supabase.rpc("courier_offer_respond", {
        _offer_id: offer.offer_id,
        _accept: accept,
      });
      if (error) throw error;
      return { res: data as { ok?: boolean; reason?: string; order_id?: string }, accept };
    },
    onSuccess: ({ res, accept }) => {
      courierSoundRef.current?.stop();
      courierSoundRef.current = null;
      void qc.invalidateQueries({ queryKey: ["courier-offers"] });
      if (!res?.ok) {
        const reason = res?.reason;
        if (reason === "already_taken") toast.info(t("courier.toast.taken"));
        else if (reason === "already_on_a_job") toast.error(t("courier.toast.busy"));
        else toast.info(t("courier.toast.expired"));
        return;
      }
      if (!accept) {
        toast.success(t("courier.toast.rejected"));
        return;
      }
      hapticNotification("success");
      toast.success(t("courier.toast.accepted"));
      void qc.invalidateQueries({ queryKey: ["courier-active", expert?.id] });
      if (res.order_id) navigate({ to: "/courier/$id", params: { id: res.order_id } });
    },
    onError: (err: Error) => toast.error(friendlyError(err, t("courier.toast.failed"))),
  });

  const tracker = useExpertLocationTracking(online);

  const locationState = tracker.state;
  // Last location the server already knows about. After a cold start (app was
  // closed / killed) the in-memory tracker has nothing yet, but the backend
  // still holds a recent fix — use it so orders keep flowing immediately.
  const serverCoords: Coords | null = useMemo(() => {
    const lat = Number(expert?.current_lat);
    const lng = Number(expert?.current_lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) return null;
    return { lat, lng };
  }, [expert?.current_lat, expert?.current_lng]);
  const serverFixAt = useMemo(() => {
    const raw = expert?.location_updated_at;
    if (!raw) return null;
    const ms = new Date(raw).getTime();
    return Number.isFinite(ms) ? ms : null;
  }, [expert?.location_updated_at]);

  const coordsRef = useRef<Coords | null>(null);
  useEffect(() => {
    coordsRef.current =
      locationState.status === "ok" ? locationState.coords : (serverCoords ?? null);
  }, [locationState, serverCoords]);

  // "Fresh" = a fix was persisted within the last 15 minutes, either by this
  // session or (after a restart) by the background service / previous session.
  const [nowTick, setNowTick] = useState(() => Date.now());
  useEffect(() => {
    if (!online) return;
    const t = window.setInterval(() => setNowTick(Date.now()), 15_000);
    return () => window.clearInterval(t);
  }, [online]);
  const LOCATION_FRESH_MS = 15 * 60_000;
  const lastFixAt = Math.max(tracker.lastPushedAt ?? 0, serverFixAt ?? 0) || null;
  const locationFresh =
    lastFixAt != null && (tracker.isHidden || nowTick - lastFixAt < LOCATION_FRESH_MS);


  // Broadcast radius (fetched once)
  const { data: dispatchCfg } = useQuery({
    queryKey: ["dispatch-config"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_broadcast_radius_km");
      if (error) throw error;
      return data as number | null;
    },
  });
  const radiusKm = Number(dispatchCfg ?? 5);


  // Broadcast queue
  const [candidates, setCandidates] = useState<BroadcastCandidate[]>([]);
  const [locationBlocked, setLocationBlocked] = useState(false);
  // Device Location (GPS) master switch is OFF — distinct from permission denial.
  const [gpsOff, setGpsOff] = useState(false);
  const candidatesRef = useRef(candidates);
  candidatesRef.current = candidates;
  const dismissedRef = useRef<Set<string>>(new Set());

  const removeCandidate = useCallback((bookingId: string) => {
    setCandidates((prev) => {
      const target = prev.find((c) => c.booking.id === bookingId);
      target?.soundHandle.stop();
      return prev.filter((c) => c.booking.id !== bookingId);
    });
  }, []);

  // "Dismiss" only deprioritizes: the booking stays eligible and visible,
  // sorted to the bottom of the list. It is never permanently removed here.
  const dismissCandidate = useCallback((bookingId: string) => {
    dismissedRef.current.add(bookingId);
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.booking.id !== bookingId || c.dismissed) return c;
        c.soundHandle.stop();
        return { ...c, dismissed: true };
      }),
    );
  }, []);


  const evaluateBooking = useCallback(
    async (booking: BroadcastBooking) => {
      const reject = (reason: string) => {
        console.log("[broadcast][evaluate] skip", booking.id, reason);
      };
      if (!online) return reject("offline");
      if (isBusy) return reject("isBusy");
      // Skill gate: never offer an order from a category this expert is not
      // approved for. Until skills are loaded, hold everything back.
      if (!skillsLoaded) return reject("skills not loaded");
      if (booking.service_category_id && !approvedSkillIds.has(booking.service_category_id)) {
        return reject(`skill not approved (${booking.service_category_id})`);
      }
      // NOTE: previously-dismissed bookings are still eligible — they simply
      // render at the bottom of the list (see `dismissed` flag below).

      if (candidatesRef.current.some((c) => c.booking.id === booking.id)) return reject("dup");
      if (booking.assigned_expert_id) return reject("already assigned");
      if (booking.status !== "accepted") return reject(`status=${booking.status}`);
      if (booking.deleted_at) return reject("deleted");
      if (booking.dispatch_exhausted_at) return reject("dispatch exhausted");
      // Immediate bookings age out after 30 minutes; advance bookings stay
      // queueable from `leadHours` before their slot until the slot passes.
      if (
        !isBookingQueueable(booking, {
          maxAgeMs: BROADCAST_MAX_AGE_MS,
          leadHours: leadHoursRef.current,
        })
      ) {
        return reject("stale / outside slot window");
      }
      const myCoords = coordsRef.current;
      if (!myCoords) return reject("no expert coords");
      if (booking.booking_lat == null || booking.booking_lng == null) return reject("no booking coords");
      const distanceKm = haversineKm(myCoords, {
        lat: Number(booking.booking_lat),
        lng: Number(booking.booking_lng),
      });
      if (distanceKm > radiusKm) return reject(`out of radius (${distanceKm.toFixed(2)}km > ${radiusKm}km)`);

      console.log("[broadcast][evaluate] accepted candidate", booking.id, `${distanceKm.toFixed(2)}km`);
      let address: BroadcastCandidate["address"] = null;
      if (booking.address_id) {
        // Use SECURITY DEFINER RPC — the RLS policy on `addresses` only allows
        // reads for bookings already assigned to this expert, so a direct
        // SELECT returns null during broadcast and the card shows a
        // "Customer address" placeholder. The RPC returns the address when
        // the booking is an open broadcast or already assigned to us.
        const { data: addrRows, error: addrErr } = await supabase.rpc(
          "get_broadcast_booking_address",
          { p_booking_id: booking.id },
        );
        if (addrErr) console.warn("[broadcast][address] rpc error", addrErr);
        const addr = Array.isArray(addrRows) ? addrRows[0] : addrRows;
        if (addr) address = { full_address: addr.full_address, area: addr.area, city: addr.city };
      }
      const wasDismissed = dismissedRef.current.has(booking.id);
      const soundHandle = wasDismissed ? { stop: () => {} } : startNotificationLoop();
      setCandidates((prev) => {
        if (prev.some((c) => c.booking.id === booking.id)) {
          soundHandle.stop();
          return prev;
        }
        return [
          ...prev,
          { booking, address, distanceKm, soundHandle, dismissed: wasDismissed, addedAt: Date.now() },
        ];
      });

    },
    [online, isBusy, radiusKm, skillsLoaded, approvedSkillIds],
  );



  // Subscribe to broadcast events while online
  useEffect(() => {
    if (!online || !expert?.id) return;
    console.log("[broadcast][subscribe] opening channel", {
      expertId: expert.id,
      online,
      isBusy,
      radiusKm,
    });
    const ch = supabase
      .channel(`expert-${expert.id}-broadcast`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "bookings" },
        (payload) => {
          console.log("[broadcast][rt] INSERT", (payload.new as BroadcastBooking).id);
          void evaluateBooking(payload.new as BroadcastBooking);
        },
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "bookings" },
        (payload) => {
          const row = payload.new as BroadcastBooking;
          const existing = candidatesRef.current.find((c) => c.booking.id === row.id);
          if (existing && row.assigned_expert_id) {
            removeCandidate(row.id);
            toast.info("This booking was accepted by another expert.");
            return;
          }
          void evaluateBooking(row);
        },
      )
      .subscribe((status) => {
        console.log("[broadcast][subscribe] status", status);
      });
    return () => {
      supabase.removeChannel(ch);
    };
  }, [online, expert?.id, isBusy, radiusKm, evaluateBooking, removeCandidate]);


  // Catch-up fetch: realtime only delivers events fired AFTER subscribe. If the
  // expert opens the app (cold start / notification tap) while a booking is
  // already broadcasting, back-fill it here so the card still shows.
  useEffect(() => {
    if (!online || !expert?.id || isBusy) return;
    // Don't wait for a brand-new GPS fix after the app reopens: fall back to
    // the last location the server already knows for this expert.
    const myCoords = locationState.status === "ok" ? locationState.coords : serverCoords;
    if (!myCoords) return;
    console.log("[broadcast][catchup] running", {
      expertId: expert.id,
      online,
      isBusy,
      lat: myCoords.lat,
      lng: myCoords.lng,
      lastPushedAt: tracker.lastPushedAt,
      radiusKm,
    });
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select(
          "id, status, service_duration_minutes, service_label, solar_system_kw, scheduled_time_slot, scheduled_date, slot_type, address_id, booking_lat, booking_lng, assigned_expert_id, created_at, deleted_at, dispatch_exhausted_at, service_category_id, travel_fee, travel_expert_share_pct",
        )
        .eq("status", "accepted")
        .is("assigned_expert_id", null)
        .is("deleted_at", null)
        .is("dispatch_exhausted_at", null)
        // Fresh immediate bookings OR advance bookings whose slot is today or
        // later. `evaluateBooking` applies the exact slot window afterwards.
        .or(
          `created_at.gte.${new Date(Date.now() - BROADCAST_MAX_AGE_MS).toISOString()},scheduled_date.gte.${new Date().toISOString().slice(0, 10)}`,
        )
        .limit(50);
      if (cancelled) return;
      if (error) {
        console.warn("[broadcast][catchup] query error", error);
        return;
      }
      const raw = data ?? [];
      const withinRadius = raw.filter((r) => {
        if (r.booking_lat == null || r.booking_lng == null) return false;
        return (
          haversineKm(myCoords, { lat: Number(r.booking_lat), lng: Number(r.booking_lng) }) <=
          radiusKm
        );
      });
      console.log(
        `[broadcast][catchup] raw=${raw.length} withinRadius=${withinRadius.length}`,
        raw.map((r) => r.id),
      );
      for (const row of raw) {
        void evaluateBooking(row as BroadcastBooking);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [
    online,
    expert?.id,
    isBusy,
    locationState,
    serverCoords,
    tracker.lastPushedAt,
    radiusKm,
    evaluateBooking,
  ]);

  // App came back to the foreground (minimise → reopen, notification tap):
  // immediately re-check the backend for expert state, live offers and any
  // booking that started broadcasting while we were away.
  useEffect(() => {
    if (!expert?.id) return;
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      void qc.invalidateQueries({ queryKey: ["expert"] });
      void qc.invalidateQueries({ queryKey: ["courier-offers"] });
      void qc.invalidateQueries({ queryKey: ["courier-active", expert.id] });
      setNowTick(Date.now());
    };
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [expert?.id, qc]);


  // Cleanup all sounds when going offline / unmounting
  useEffect(() => {
    if (!online || isBusy) {
      candidatesRef.current.forEach((c) => c.soundHandle.stop());
      setCandidates([]);
      // Keep dismissedRef intact: a booking dismissed earlier must not be
      // re-offered just because the expert toggled offline/online again.

    }
  }, [online, isBusy]);
  useEffect(() => () => stopAllNotificationLoops(), []);

  // Backend is the source of truth for availability. If staff force the expert
  // offline (or the stale-online sweeper does), the next status sync flips
  // `online` to false here — stop the background service and tell the expert.
  const prevOnlineRef = useRef<boolean | null>(null);
  useEffect(() => {
    if (expert === undefined) return;
    const was = prevOnlineRef.current;
    prevOnlineRef.current = online;
    if (was === true && online === false && !toggle.isPending) {
      void stopBackgroundAvailabilityService();
      toast.info(t("home.toast.forcedOffline"));
    }
    if (!online) void stopBackgroundAvailabilityService();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, expert === undefined]);


  // Periodic re-verification: RLS hides UPDATE events for bookings claimed by
  // other experts (row no longer matches the public unassigned policy), so
  // realtime never tells us they were taken. Poll the currently-displayed
  // candidates and drop any that are no longer accepted-and-unassigned.
  useEffect(() => {
    if (!online || isBusy) return;
    const interval = window.setInterval(async () => {
      const ids = candidatesRef.current.map((c) => c.booking.id);
      if (ids.length === 0) return;
      const { data, error } = await supabase
        .from("bookings")
        .select("id, status, assigned_expert_id")
        .in("id", ids);
      if (error) {
        console.log("[broadcast][reverify] error", error);
        return;
      }
      const stillValid = new Set(
        (data ?? [])
          .filter((r) => r.status === "accepted" && r.assigned_expert_id == null)
          .map((r) => r.id as string),
      );
      const toRemove = ids.filter((id) => !stillValid.has(id));
      console.log(
        `[broadcast][reverify] checked=${ids.length} returned=${data?.length ?? 0} valid=${stillValid.size} removed=${toRemove.length}`,
      );
      for (const id of toRemove) removeCandidate(id);
    }, 4_000);
    return () => window.clearInterval(interval);
  }, [online, isBusy, removeCandidate]);

  // Existing assigned-booking subscription (unchanged)
  useEffect(() => {
    if (!expert?.id) return;
    const ch = supabase
      .channel(`expert-${expert.id}-bookings`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookings", filter: `assigned_expert_id=eq.${expert.id}` },
        () => {
          qc.invalidateQueries({ queryKey: ["assigned-booking", expert.id] });
          qc.invalidateQueries({ queryKey: ["upcoming-jobs", expert.id] });
          qc.invalidateQueries({ queryKey: ["expert", userId] });

        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [expert?.id, qc]);

  const assignedQ = useQuery({
    queryKey: ["assigned-booking", expert?.id],
    enabled: !!expert?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select(
          "id, status, service_duration_minutes, service_label, solar_system_kw, price, address_id, created_at, scheduled_date, scheduled_time_slot, travel_fee, travel_expert_share_pct",
        )
        .eq("assigned_expert_id", expert!.id)
        .in("status", ["expert_assigned", "on_the_way", "arrived", "in_progress"])
        .limit(50);
      if (error) throw error;
      // Running job always wins; otherwise earliest slot first.
      const rank: Record<string, number> = { in_progress: 0, arrived: 1, on_the_way: 2, expert_assigned: 3 };
      const rows = (data ?? []).slice().sort(
        (a, b) => (rank[a.status] ?? 9) - (rank[b.status] ?? 9) || slotSortKey(a) - slotSortKey(b),
      );
      return rows[0] ?? null;
    },
  });

  // "Aane wale jobs" — every job assigned to this expert, sorted by slot time.
  const upcomingQ = useQuery({
    queryKey: ["upcoming-jobs", expert?.id],
    enabled: !!expert?.id,
    refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select(
          "id, status, service_duration_minutes, service_label, solar_system_kw, created_at, scheduled_date, scheduled_time_slot, travel_fee, travel_expert_share_pct",
        )
        .eq("assigned_expert_id", expert!.id)
        .in("status", ["expert_assigned", "on_the_way", "arrived", "in_progress"])
        .limit(50);
      if (error) throw error;
      return (data ?? []).slice().sort((a, b) => slotSortKey(a) - slotSortKey(b));
    },
  });


  // Shows Google's in-app "Turn on location?" dialog and, when the expert
  // accepts, resumes the go-online flow automatically.
  const retryOnlineRef = useRef<() => void>(() => {});
  const autoPromptGps = useCallback(async () => {
    const res = await promptEnableDeviceLocation();
    if (res.enabled) {
      setGpsOff(false);
      toast.success(t("home.gps.enabled"));
      retryOnlineRef.current();
      return;
    }
    if (res.resolvable) return; // expert tapped "No thanks" — banner stays
    const opened = await openDeviceLocationSettings();
    if (!opened) toast.error(t("home.location.settingsFailed"));
  }, [t]);

  const toggle = useMutation({
    mutationFn: async (next: boolean) => {
      try {
        if (next) {
          // Permission can be granted while the phone's Location toggle is OFF.
          // Detect that first and refuse to go online.
          if (!(await isDeviceLocationEnabled())) {
            const e = new Error("Location services are off") as Error & { code?: string };
            e.code = "GPS_OFF";
            throw e;
          }
          // Outer safety net: whatever hangs — permission dialog, GPS fix,
          // or the RPC — this guarantees the mutation settles in ≤20s so the
          // UI can never stay in "Updating…" forever.
          await Promise.race([
            (async () => {
              await tracker.ensureFix();
              const { error } = await supabase.rpc("expert_set_online", { _online: true });
              if (error) throw error;
            })(),
            new Promise((_, reject) =>
              setTimeout(() => reject(new Error("Toggle timed out after 20s")), 20_000),
            ),
          ]);
          // Opt-in background service: only start if the expert has already
          // granted ACCESS_BACKGROUND_LOCATION via Profile. Otherwise this is
          // a silent no-op — foreground-only behavior remains unchanged.
          try {
            const bg = await checkBackgroundLocation();
            console.log("[expert][toggle] bg check before start", bg);
            // A location-typed foreground service keeps reporting with only
            // foreground ("while using the app") permission, so start it
            // whenever foreground location is granted. "Allow all the time"
            // only makes it more resilient, it is not a prerequisite.
            if (bg.foreground || bg.background) {
              const started = await startBackgroundAvailabilityService();
              console.log("[expert][toggle] bg service start result", started);
            } else {
              console.log("[expert][toggle] bg service NOT started — no location permission");
            }
          } catch (e) {
            console.warn("[expert][toggle] bg service start skipped", e);
          }
          return next;
        }
        const { error } = await supabase.rpc("expert_set_online", { _online: false });
        if (error) throw error;
        // Always attempt to stop — safe no-op if never started or not Android.
        try {
          await stopBackgroundAvailabilityService();
        } catch (e) {
          console.warn("[expert][toggle] bg service stop failed", e);
        }
        return next;
      } catch (err) {
        console.warn("[expert][toggle] failed", err);
        throw err;
      }
    },
    onSuccess: () => {
      setLocationBlocked(false);
      setGpsOff(false);
      qc.invalidateQueries({ queryKey: ["expert", userId] });
    },
    onError: (err: Error) => {
      const msg = err.message || "";
      if ((err as Error & { code?: string }).code === "GPS_OFF") {
        setGpsOff(true);
        void autoPromptGps();
        return;
      }
      if (isLocationBlockedError(err)) {
        setLocationBlocked(true);
        return;
      }
      if (/permission/i.test(msg) || /denied/i.test(msg)) {
        toast.error(t("home.toast.locationPermission"));
      } else if (/timed out/i.test(msg) || /timeout/i.test(msg)) {
        toast.error(t("home.toast.locationTimeout"));
      } else {
        toast.error(msg || t("home.toast.statusFailed"));
      }
    },
  });

  // Mid-session watchdog: the expert can switch the phone's Location toggle off
  // after going online. Poll every 20s (and on app resume) and, when it's off,
  // set them offline so dispatch never treats them as reachable.
  useEffect(() => {
    if (!online) return;
    let cancelled = false;
    let prompted = false;
    const check = async () => {
      const enabled = await isDeviceLocationEnabled();
      if (cancelled) return;
      if (enabled) {
        prompted = false;
        setGpsOff(false);
        return;
      }
      setGpsOff(true);
      await stopBackgroundAvailabilityService();
      const { error } = await supabase.rpc("expert_set_online", { _online: false });
      if (error) console.warn("[expert][gps-watchdog] set offline failed", error);
      qc.invalidateQueries({ queryKey: ["expert", userId] });
      // Ask once per "location switched off" episode, not every 20s.
      if (!prompted) {
        prompted = true;
        void autoPromptGps();
      }
    };
    void check();
    const interval = window.setInterval(() => void check(), 20_000);
    const onVis = () => {
      if (!document.hidden) void check();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [online, qc, userId, autoPromptGps]);


  const acceptBroadcast = useMutation({
    mutationFn: async (bookingId: string) => {
      if (!expert?.id) throw new Error("Expert profile unavailable");
      console.log("[broadcast][accept] calling claim_booking_as_expert", { bookingId, expertId: expert.id });
      const { data, error } = await supabase.rpc("claim_booking_as_expert", {
        p_booking_id: bookingId,
      });
      console.log("[broadcast][accept] claim result", { bookingId, data, error });
      if (error) throw error;
      if (!data) throw new Error("Claim returned no booking — it may have been taken.");
      return bookingId;
    },
    onSuccess: (bookingId) => {
      toast.success(t("home.toast.accepted"));
      removeCandidate(bookingId);
      qc.invalidateQueries({ queryKey: ["assigned-booking", expert?.id] });
      qc.invalidateQueries({ queryKey: ["expert", userId] });
      navigate({ to: "/booking/$id", params: { id: bookingId } });
    },
    onError: (err: Error, bookingId) => {
      const msg = err?.message || String(err) || "";
      console.warn("[broadcast][accept] failed", { bookingId, msg, err });
      if (/already been accepted|already accepted|not found|no booking/i.test(msg)) {
        toast.info(t("home.toast.takenByOther"));
        removeCandidate(bookingId);
        return;
      }
      toast.error(msg || t("home.toast.acceptFailed"));
    },
    onSettled: (data, error, bookingId) => {
      // Safety net: if neither onSuccess nor onError produced a visible toast
      // (e.g. thrown non-Error, canceled mutation, callback threw), always
      // surface *something* so Accept can never fail completely silently.
      if (!data && !error) {
        console.warn("[broadcast][accept] settled with neither data nor error", { bookingId });
        toast.error(t("home.toast.generic"));
      }
    },
  });


  // GPS banner: try the in-app "Turn on location?" dialog first, then fall
  // back to deep-linking the phone's Location settings page.
  retryOnlineRef.current = () => {
    if (!online) toggle.mutate(true);
  };

  const handleEnableLocation = useCallback(async () => {
    hapticImpact("light");
    await autoPromptGps();
  }, [autoPromptGps]);

  const handleOpenAppSettings = useCallback(async () => {
    hapticImpact("light");
    const opened = await openAppLocationSettings();
    if (!opened) toast.error(t("home.location.settingsFailed"));
  }, [t]);

  const onPullRefresh = useCallback(async () => {
    await Promise.all([
      qc.invalidateQueries({ queryKey: ["expert", userId] }),
      qc.invalidateQueries({ queryKey: ["assigned-booking"] }),
      qc.invalidateQueries({ queryKey: ["upcoming-jobs"] }),

      qc.invalidateQueries({ queryKey: ["approved-skills-count"] }),
    ]);
  }, [qc, userId]);

  if (loading || !userId) {
    return <div className="flex min-h-[100dvh] items-center justify-center bg-background"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  }

  const assigned = assignedQ.data;
  // Exclude the job already shown in the big active card above.
  const upcomingJobs = (upcomingQ.data ?? []).filter((j) => j.id !== assigned?.id);


  // Newest first; dismissed items sink to the bottom but stay acceptable.
  const sortedCandidates = [...candidates].sort((a, b) => {
    if (a.dismissed !== b.dismissed) return a.dismissed ? 1 : -1;
    const at = a.booking.created_at ? new Date(a.booking.created_at).getTime() : a.addedAt;
    const bt = b.booking.created_at ? new Date(b.booking.created_at).getTime() : b.addedAt;
    return bt - at;
  });


  return (
    <PullToRefresh className="relative" onRefresh={onPullRefresh}>
    <SlotReminder jobs={upcomingQ.data ?? []} />

    <div className="mx-auto flex min-h-[100dvh] w-full max-w-md flex-col bg-background pb-[calc(env(safe-area-inset-bottom)+6rem)]">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-background px-6 pb-4 pt-[calc(var(--safe-top)+1.5rem)]">
        <img src={badiyosBlue.url} alt="badiyos" className="h-7 w-auto" />
        <div className="flex items-center gap-2">
          <Link
            to="/sos"
            aria-label={t("aria.sos")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-destructive)]/10 text-[color:var(--color-destructive)] active:scale-95 transition"
          >
            <AlertTriangle className="h-[18px] w-[18px]" strokeWidth={2.4} />
          </Link>
          <Link to="/profile" className="rounded-full" aria-label={t("aria.profile")}>
            {expert?.photo_url ? (
              <img src={resolveExpertPhoto(expert.photo_url) ?? undefined} onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }} alt={expert.name ?? "Expert"} className="h-9 w-9 rounded-full object-cover border border-border" />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--color-charcoal)] text-[13px] font-bold text-white">
                {initials(expert?.name)}
              </div>
            )}
          </Link>
        </div>
      </header>

      {activeCourier.data && (
        <section className="px-6 pb-4">
          <Link
            to="/courier/$id"
            params={{ id: activeCourier.data.id }}
            className="flex items-center gap-3 rounded-[18px] bg-primary p-4 text-primary-foreground shadow-[var(--shadow-brand-md)]"
          >
            <Bike className="h-6 w-6" />
            <div className="flex-1">
              <p className="text-[15px] font-bold">{t("courier.active.banner")}</p>
              <p className="text-[13px] opacity-85">{activeCourier.data.order_code ?? ""}</p>
            </div>
            <span className="text-[13px] font-bold underline">{t("courier.active.view")}</span>
          </Link>
        </section>
      )}



      {gpsOff && (
        <section className="px-6 pb-4">
          <div className="rounded-[18px] border border-[color:var(--color-destructive)]/30 bg-[color:var(--color-destructive)]/5 p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-5 w-5 text-[color:var(--color-destructive)]" />
              <div className="flex-1">
                <p className="text-[15px] font-bold text-foreground">{t("home.gps.offTitle")}</p>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {online ? t("home.gps.offOnlineBody") : t("home.gps.offBody")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => { void handleEnableLocation(); }}
              className="mt-3 flex h-11 w-full items-center justify-center rounded-[14px] bg-primary text-[15px] font-bold text-primary-foreground"
            >
              {t("home.gps.openLocationSettings")}
            </button>
          </div>
        </section>
      )}


      {locationBlocked && (
        <section className="px-6 pb-4">
          <div className="rounded-[18px] border border-[color:var(--color-destructive)]/30 bg-[color:var(--color-destructive)]/5 p-4">
            <p className="text-[15px] font-bold text-foreground">{t("home.location.blockedTitle")}</p>
            <p className="mt-1 text-[13px] text-muted-foreground">{t("home.location.blockedBody")}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => { void handleOpenAppSettings(); }}
                className="flex h-11 flex-1 items-center justify-center rounded-[14px] bg-primary text-[15px] font-bold text-primary-foreground"
              >
                {t("home.location.openSettings")}
              </button>
              <button
                type="button"
                onClick={() => setLocationBlocked(false)}
                className="flex h-11 items-center justify-center rounded-[14px] border border-border bg-card px-4 text-[15px] font-bold text-foreground"
              >
                {t("home.location.dismiss")}
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="px-6">
        <div
          className={`rounded-[18px] border p-6 transition ${
            online
              ? "border-primary bg-primary shadow-[var(--shadow-brand-md)] card-lift"
              : "border-border bg-card card-lift"
          }`}
        >
          <p
            className={`text-[12px] font-bold uppercase tracking-[0.08em] ${
              online ? "text-primary-foreground/85" : "text-muted-foreground"
            }`}
          >
            {t("home.status")}
          </p>
          <p
            className={`mt-1 text-[26px] font-bold leading-tight ${
              online ? "text-primary-foreground" : "text-foreground"
            }`}
          >
            {online ? t("home.online") : t("home.offline")}
          </p>
          <p
            className={`mt-1 text-[14px] ${
              online ? "text-primary-foreground/85" : "text-muted-foreground"
            }`}
          >
            {online ? t("home.online.sub") : t("home.offline.sub")}
          </p>

          <button
            type="button"
            role="switch"
            aria-checked={online}
            disabled={toggle.isPending}
            onClick={() => {
              hapticImpact("medium");
              toggle.mutate(!online);
            }}
            className={`mt-6 flex h-[52px] w-full items-center justify-between rounded-[14px] px-2 transition disabled:opacity-60 ${
              online ? "bg-primary-foreground/20" : "bg-muted"
            }`}
          >
            <span
              className={`pl-3 text-[15px] font-bold ${
                online ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              {toggle.isPending ? t("home.toggle.updating") : online ? t("home.toggle.goOffline") : t("home.toggle.goOnline")}
            </span>
            <span
              className={`relative flex h-10 w-[72px] items-center rounded-full transition ${
                online ? "bg-primary-foreground" : "bg-border"
              }`}
            >
              <span
                className={`absolute h-8 w-8 rounded-full shadow-md transition-all ${
                  online ? "bg-primary" : "bg-card"
                }`}
                style={{ left: online ? "36px" : "4px" }}
              />
            </span>
          </button>
        </div>

        {online &&
          !tracker.isHidden &&
          // While a fresh fix is still being acquired (app just reopened) we
          // stay quiet instead of flashing a scary warning line.
          (locationFresh ||
            locationState.status === "denied" ||
            locationState.status === "unavailable") && (
          <div
            className={`mt-3 flex items-start gap-2 rounded-[14px] border p-3 ${
              locationFresh
                ? "border-[color:var(--success-border)] bg-[color:var(--success-soft)]"
                : "border-[color:var(--warning-border)] bg-[color:var(--warning-soft)]"
            }`}
          >
            {locationFresh ? (
              <MapPin className="mt-0.5 h-4 w-4 text-[color:var(--success)]" />
            ) : (
              <AlertTriangle className="mt-0.5 h-4 w-4 text-[color:var(--warning-icon)]" />
            )}
            <p
              className={`text-[13px] font-semibold ${
                locationFresh
                  ? "text-[color:var(--success-strong)]"
                  : "text-[color:var(--warning-strong)]"
              }`}
            >
              {locationFresh
                ? t("home.location.active")
                : locationState.status === "denied"
                  ? t("home.location.denied")
                  : locationState.status === "unavailable"
                    ? t("home.location.unavailableWith", { message: locationState.message ?? "" })
                    : locationState.status === "requesting"
                      ? t("home.location.requesting")
                      : t("home.location.unavailable")}
            </p>
          </div>
        )}


      </section>

      {needsSkillSetup && (
        <section className="mt-4 px-6">
          <Link
            to="/skills"
            className="flex items-center gap-3 rounded-[18px] border border-amber-200 bg-amber-50 p-4"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
              <AlertTriangle className="h-5 w-5 text-amber-700" />
            </div>
            <div className="flex-1">
              <p className="text-[15px] font-bold text-amber-900">{t("home.skills.title")}</p>
              <p className="mt-0.5 text-[13px] text-amber-800">{t("home.skills.sub")}</p>
            </div>
          </Link>
        </section>
      )}

      {assigned ? (

        <section className="mt-6 px-6">
          <button
            onClick={() => navigate({ to: "/booking/$id", params: { id: assigned.id } })}
            className="w-full rounded-[18px] border border-border bg-card p-5 text-left card-lift transition active:scale-[0.99]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[color:var(--color-accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                {assigned.status === "in_progress" ? t("home.badge.inProgress") : t("home.badge.newBooking")}
              </span>
              <SlotChip booking={assigned} />
            </div>
            <p className="mt-3 text-[18px] font-bold text-foreground">{serviceTitle(assigned.service_label, assigned.service_duration_minutes)}</p>
            <SolarSize kw={assigned.solar_system_kw} />
            <TravelBadge booking={assigned} className="mt-2" />
            <div className="mt-2 flex items-center gap-1 text-[13px] font-semibold text-[color:var(--text-secondary)]">
              <MapPin className="h-4 w-4" /> {t("home.card.tapDetails")}
            </div>
          </button>
        </section>

      ) : sortedCandidates.length > 0 || courierOffers.length > 0 ? (
        <section className="mt-6 flex-1 px-6" data-tick={offerTick}>
          <h2 className="mb-3 text-[16px] font-bold text-foreground">
            {t("home.broadcast.listTitle")} ({sortedCandidates.length + courierOffers.length})
          </h2>
          <ul className="flex flex-col gap-3 pb-4">
            {/* Parcel delivery offers sit in the same queue, same card design. */}
            {courierOffers.map((o) => {
              const left = Math.max(
                0,
                Math.ceil((new Date(o.expires_at).getTime() - Date.now()) / 1000),
              );
              const expired = left <= 0;
              const pending =
                respondCourier.isPending && respondCourier.variables?.offer.offer_id === o.offer_id;
              return (
                <li key={o.offer_id}>
                  <div
                    className={`rounded-[18px] border border-border bg-card p-5 card-lift transition ${
                      expired ? "opacity-60" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                        <Bike className="h-3.5 w-3.5" />{" "}
                        {o.source === "store"
                          ? `${t("courier.store.label")}${o.store_name ? ` · ${o.store_name}` : ""}${
                              o.item_count ? ` · ${t("courier.store.items", { n: String(o.item_count) })}` : ""
                            }`
                           : o.source === "business"
                             ? o.business_trip?.business_name
                               ? o.business_trip.trip_no != null && o.business_trip.trip_label
                                 ? t("courier.business.heading", { n: o.business_trip.trip_no, label: o.business_trip.trip_label, business: o.business_trip.business_name })
                                 : o.business_trip.business_name
                               : t("courier.job.title")
                          : t("courier.job.title")}
                      </span>
                      <span className="text-[13px] font-bold text-primary">
                        {expired
                          ? t("courier.offer.expired")
                          : t("courier.offer.expiresIn", { sec: String(left) })}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[15px] font-bold text-foreground">
                      <Clock className="h-4 w-4 text-primary" />
                      {t("courier.offer.earning")} {formatINR(Number(o.earning ?? 0))}
                    </div>
                    {(Number(o.pickup_count ?? 1) > 1 || Number(o.drop_count ?? 1) > 1) && (
                      <p className="mt-1 text-[13px] font-semibold text-primary">
                        {t("courier.offer.multi", { p: String(o.pickup_count ?? 1), d: String(o.drop_count ?? 1) })}
                      </p>
                    )}
                    <div className="mt-3 flex items-start gap-2 rounded-[14px] bg-[color:var(--divider)] p-3">
                      <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                      <div className="text-[13px] leading-snug text-foreground">
                        <p className="font-semibold">
                          {t("courier.offer.pickup")}: {o.pickup_area ?? "—"}
                        </p>
                        <p className="text-[color:var(--text-secondary)]">
                          {t("courier.offer.drop")}: {o.drop_area ?? "—"}
                        </p>
                        <p className="mt-1 text-[12px] font-semibold text-[color:var(--text-secondary)]">
                          {t("courier.offer.trip", { km: String(o.trip_km ?? 0) })}
                          {o.distance_to_pickup_km != null
                            ? ` · ${t("courier.offer.away", { km: Number(o.distance_to_pickup_km).toFixed(1) })}`
                            : ""}
                        </p>
                      </div>
                    </div>
                    {!expired && (
                      <div className="mt-4 flex gap-3">
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => {
                            hapticImpact("light");
                            respondCourier.mutate({ offer: o, accept: false });
                          }}
                          className="h-[52px] flex-1 rounded-[14px] border border-border bg-card text-[15px] font-bold text-foreground disabled:opacity-60"
                        >
                          {t("home.broadcast.dismiss")}
                        </button>
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => {
                            hapticNotification("success");
                            respondCourier.mutate({ offer: o, accept: true });
                          }}
                          className="h-[52px] flex-[1.4] rounded-[14px] bg-primary text-[15px] font-bold text-white disabled:opacity-60"
                        >
                          {pending ? t("home.broadcast.accepting") : t("home.broadcast.accept")}
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
            {sortedCandidates.map((c) => (
              <li key={c.booking.id}>
                <SwipeToDismiss
                  onDismiss={() => dismissCandidate(c.booking.id)}
                  className={`rounded-[18px] border border-border bg-card p-5 card-lift transition ${
                    c.dismissed ? "opacity-70" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                      {t("home.broadcast.badge")}
                    </span>
                    {!c.dismissed && (
                      <button
                        type="button"
                        aria-label="Dismiss"
                        onClick={() => dismissCandidate(c.booking.id)}
                        className="rounded-full p-1 text-[color:var(--text-secondary)] hover:bg-[color:var(--divider)]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[15px] font-bold text-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    {serviceTitle(c.booking.service_label, c.booking.service_duration_minutes)}
                    {c.booking.scheduled_time_slot ? ` · ${c.booking.scheduled_time_slot}` : ""}
                  </div>
                  <TravelBadge booking={c.booking} className="mt-2" />
                  <SolarSize kw={c.booking.solar_system_kw} />
                  {c.booking.solar_system_kw != null && <div className="mt-2"><SlotChip booking={c.booking} /></div>}
                  <div className="mt-3 flex items-start gap-2 rounded-[14px] bg-[color:var(--divider)] p-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                    <div className="text-[13px] leading-snug text-foreground">
                      <p className="font-semibold"><Tr text={c.address?.full_address} fallback={t("home.broadcast.address")} /></p>
                      {(c.address?.area || c.address?.city) && (
                        <p className="text-[color:var(--text-secondary)]">
                          <Tr text={[c.address?.area, c.address?.city].filter(Boolean).join(", ")} />
                        </p>
                      )}
                      <p className="mt-1 text-[12px] font-semibold text-[color:var(--text-secondary)]">
                        {c.distanceKm < 0.1 ? t("home.broadcast.nearby") : t("home.broadcast.kmAway", { km: c.distanceKm.toFixed(2) })}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-3">
                    {!c.dismissed && (
                      <button
                        type="button"
                        onClick={() => {
                          hapticImpact("light");
                          dismissCandidate(c.booking.id);
                        }}
                        className="h-[52px] flex-1 rounded-[14px] border border-border bg-card text-[15px] font-bold text-foreground"
                      >
                        {t("home.broadcast.dismiss")}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={acceptBroadcast.isPending && acceptBroadcast.variables === c.booking.id}
                      onClick={() => {
                        hapticNotification("success");
                        acceptBroadcast.mutate(c.booking.id);
                      }}
                      className="h-[52px] flex-[1.4] rounded-[14px] bg-primary text-[15px] font-bold text-white disabled:opacity-60"
                    >
                      {acceptBroadcast.isPending && acceptBroadcast.variables === c.booking.id ? t("home.broadcast.accepting") : t("home.broadcast.accept")}
                    </button>
                  </div>
                </SwipeToDismiss>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
          <div className="icon-tile-strong flex h-20 w-20 items-center justify-center rounded-full">
            <Inbox className="h-9 w-9 text-primary" strokeWidth={2} />
          </div>
          <h2 className="mt-5 text-[20px] font-bold text-foreground">
            {isBusy ? t("home.empty.busy.title") : t("home.empty.waiting.title")}
          </h2>
          <p className="mt-2 max-w-xs text-[14px] text-[color:var(--text-secondary)]">
            {isBusy
              ? t("home.empty.busy.sub")
              : online ? t("home.empty.online.sub") : t("home.empty.offline.sub")}
          </p>
        </section>
      )}

      {/* Aane wale jobs — every assigned job, sorted by time. */}
      {upcomingJobs.length > 0 && (
        <section className="mt-6 px-6">
          <h2 className="mb-3 text-[17px] font-extrabold text-foreground">
            {t("home.upcoming.title")}
          </h2>
          <ul className="flex flex-col gap-3">
            {upcomingJobs.map((j) => (
              <li key={j.id}>
                <button
                  onClick={() => navigate({ to: "/booking/$id", params: { id: j.id } })}
                  className="w-full rounded-[18px] border border-border bg-card p-4 text-left card-lift transition active:scale-[0.99]"
                >
                  <SlotChip booking={j} />
                  <p className="mt-2.5 text-[17px] font-bold text-foreground">
                    {serviceTitle(j.service_label, j.service_duration_minutes)}
                  </p>
                  <SolarSize kw={j.solar_system_kw} />
                  <TravelBadge booking={j} className="mt-1.5" />
                  <div className="mt-1 flex items-center gap-1 text-[13px] font-semibold text-[color:var(--text-secondary)]">
                    <Clock className="h-4 w-4" /> {t("home.upcoming.open")}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}



      <nav
        className="fixed inset-x-0 bottom-0 z-50 mx-auto grid w-full max-w-md grid-cols-4 gap-2 border-t border-border bg-background px-6 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]"
      >
        {[
          { to: "/history" as const, label: t("home.nav.history"), Icon: History },
          { to: "/wallet" as const, label: t("home.nav.wallet"), Icon: Wallet },
          { to: "/rewards" as const, label: t("home.nav.rewards"), Icon: Award },
          { to: "/support" as const, label: t("home.nav.help"), Icon: LifeBuoy },
        ].map(({ to, label, Icon }) => (
          <Link key={to} to={to} className="flex flex-col items-center gap-1 rounded-[14px] border border-border bg-card py-3 text-center card-lift">
            <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
            <span className="text-[11px] font-semibold text-foreground">{label}</span>
          </Link>
        ))}
      </nav>


    </div>
    </PullToRefresh>
  );
}


