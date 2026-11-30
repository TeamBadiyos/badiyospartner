import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Camera, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useT } from "@/lib/i18n";
import { hasSolarPhotos } from "@/lib/solar-booking";

export function SolarPhotoProof({ bookingId, onContinue, onBack }: { bookingId: string; onContinue: () => void; onBack: () => void }) {
  const t = useT();
  const qc = useQueryClient();
  const input = useRef<HTMLInputElement>(null);
  const selectedKind = useRef<"before" | "after">("before");
  const [uploading, setUploading] = useState<"before" | "after" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const queryKey = ["solar-photo-proofs", bookingId];
  const photos = useQuery({
    queryKey,
    queryFn: async () => {
      const { data, error } = await supabase.from("booking_photo_proofs").select("kind,storage_path").eq("booking_id", bookingId);
      if (error) throw error;
      const rows = data ?? [];
      if (!rows.length) return [];
      const { data: urls, error: urlError } = await supabase.storage.from("booking-proofs").createSignedUrls(rows.map((p) => p.storage_path), 3600);
      if (urlError) throw urlError;
      return rows.map((p) => ({ ...p, url: urls?.find((u) => u.path === p.storage_path)?.signedUrl ?? null }));
    },
  });

  async function upload(file: File | undefined) {
    if (!file || uploading) return;
    const kind = selectedKind.current;
    setUploading(kind);
    setError(null);
    try {
      const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
      const path = `${bookingId}/${kind}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from("booking-proofs").upload(path, file, { contentType: file.type || "image/jpeg", upsert: false });
      if (uploadError) throw uploadError;
      const { error: saveError } = await supabase.rpc("expert_save_booking_photo", { _booking_id: bookingId, _kind: kind, _storage_path: path });
      if (saveError) throw saveError;
      await qc.invalidateQueries({ queryKey });
    } catch {
      setError(t("solar.photos.failed"));
    } finally {
      setUploading(null);
      if (input.current) input.current.value = "";
    }
  }

  const ready = !photos.isError && !photos.isPending && hasSolarPhotos(photos.data ?? []);
  return (
    <div className="flex flex-1 flex-col px-6">
      <h1 className="text-[28px] font-extrabold leading-tight text-foreground">{t("solar.photos.title")}</h1>
      <p className="mt-2 text-base text-muted-foreground">{t("solar.photos.hint")}</p>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" capture="environment" className="hidden" aria-label={t("solar.photos.add")} onChange={(e) => void upload(e.target.files?.[0])} />
      {photos.isPending && <p role="status" className="mt-4 text-base text-muted-foreground">{t("solar.photos.loading")}</p>}
      {photos.isError && <div className="mt-4"><p role="alert" className="text-destructive">{t("solar.photos.loadFailed")}</p><Button variant="outline" onClick={() => void photos.refetch()}>{t("solar.photos.retry")}</Button></div>}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {(["before", "after"] as const).map((kind) => {
          const photo = photos.data?.find((p) => p.kind === kind);
          return <div key={kind} className="min-w-0 rounded-lg border border-border bg-card p-3">
            <p className="mb-2 text-base font-bold text-foreground">{t(kind === "before" ? "solar.photos.before" : "solar.photos.after")}</p>
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-md bg-muted">
              {photo?.url ? <img src={photo.url} alt={t(kind === "before" ? "solar.photos.before" : "solar.photos.after")} className="h-full w-full object-cover" /> : <Camera className="h-8 w-8 text-muted-foreground" />}
            </div>
            <Button variant="outline" className="mt-3 min-h-12 w-full whitespace-normal px-2" disabled={!!uploading || photos.isPending || photos.isError} onClick={() => { selectedKind.current = kind; input.current?.click(); }}>
              {uploading === kind ? <Loader2 className="animate-spin" /> : photo ? <CheckCircle2 /> : <Camera />}
              {uploading === kind ? t("solar.photos.saving") : photo ? t("solar.photos.retake") : t("solar.photos.add")}
            </Button>
          </div>;
        })}
      </div>
      {error && <p role="alert" className="mt-4 text-base font-semibold text-destructive">{error}</p>}
      <div className="mt-auto pt-6">
        {!ready && <p className="mb-3 text-center text-sm text-muted-foreground">{t("solar.photos.required")}</p>}
        <Button className="min-h-[58px] w-full whitespace-normal text-base font-bold" disabled={!ready || !!uploading} onClick={onContinue}>{t("solar.photos.continue")}</Button>
        <Button variant="outline" className="mt-3 min-h-[52px] w-full text-base font-bold" disabled={!!uploading} onClick={onBack}>{t("solar.photos.back")}</Button>
      </div>
    </div>
  );
}