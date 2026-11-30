CREATE TABLE public.booking_photo_proofs (
 booking_id uuid NOT NULL REFERENCES public.bookings(id),
 kind text NOT NULL CHECK (kind IN ('before','after')),
 storage_path text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (booking_id,kind)
);
GRANT SELECT ON public.booking_photo_proofs TO authenticated;
GRANT ALL ON public.booking_photo_proofs TO service_role;
ALTER TABLE public.booking_photo_proofs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Assigned expert reads booking photos" ON public.booking_photo_proofs FOR SELECT TO authenticated USING (EXISTS(SELECT 1 FROM public.bookings b WHERE b.id=booking_id AND b.assigned_expert_id=public.get_expert_id_for_auth(auth.uid())));
CREATE POLICY "Staff reads booking photos" ON public.booking_photo_proofs FOR SELECT TO authenticated USING(public.is_active_staff(auth.uid(),ARRAY['super_admin','ops_manager']));
CREATE POLICY "Solar expert uploads booking photos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (
 bucket_id='booking-proofs' AND (storage.foldername(name))[2] IN ('before','after') AND EXISTS(SELECT 1 FROM public.bookings b WHERE b.id::text=(storage.foldername(name))[1] AND b.assigned_expert_id=public.get_expert_id_for_auth(auth.uid()) AND b.status='in_progress' AND public.booking_capacity_group(b.service_category_id,b.service_label)='solar')
);
CREATE POLICY "Assigned expert reads booking photo files" ON storage.objects FOR SELECT TO authenticated USING(bucket_id='booking-proofs' AND EXISTS(SELECT 1 FROM public.bookings b WHERE b.id::text=(storage.foldername(name))[1] AND b.assigned_expert_id=public.get_expert_id_for_auth(auth.uid())));
CREATE POLICY "Staff reads booking photo files" ON storage.objects FOR SELECT TO authenticated USING(bucket_id='booking-proofs' AND public.is_active_staff(auth.uid(),ARRAY['super_admin','ops_manager']));
CREATE OR REPLACE FUNCTION public.expert_save_booking_photo(_booking_id uuid,_kind text,_storage_path text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE b public.bookings; eid uuid;
BEGIN
 eid:=public.get_expert_id_for_auth(auth.uid());
 SELECT * INTO b FROM public.bookings WHERE id=_booking_id FOR UPDATE;
 IF eid IS NULL OR b.id IS NULL OR b.assigned_expert_id IS DISTINCT FROM eid THEN RAISE EXCEPTION 'Not your booking'; END IF;
 IF b.status<>'in_progress' OR public.booking_capacity_group(b.service_category_id,b.service_label)<>'solar' THEN RAISE EXCEPTION 'Photos are only accepted for a running Solar booking'; END IF;
 IF _kind IS NULL OR _kind NOT IN ('before','after') OR _storage_path IS NULL OR split_part(_storage_path,'/',1)<>_booking_id::text OR split_part(_storage_path,'/',2)<>_kind THEN RAISE EXCEPTION 'Invalid photo path'; END IF;
 IF NOT EXISTS(SELECT 1 FROM storage.objects WHERE bucket_id='booking-proofs' AND name=_storage_path) THEN RAISE EXCEPTION 'Photo has not uploaded'; END IF;
 INSERT INTO public.booking_photo_proofs(booking_id,kind,storage_path) VALUES(_booking_id,_kind,_storage_path) ON CONFLICT(booking_id,kind) DO UPDATE SET storage_path=excluded.storage_path,updated_at=now();
END $$;
REVOKE ALL ON FUNCTION public.expert_save_booking_photo(uuid,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.expert_save_booking_photo(uuid,text,text) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.solar_completion_photo_guard() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NEW.status='completed' AND OLD.status IS DISTINCT FROM 'completed' AND public.booking_capacity_group(NEW.service_category_id,NEW.service_label)='solar' AND (SELECT count(*) FROM public.booking_photo_proofs p JOIN storage.objects o ON o.bucket_id='booking-proofs' AND o.name=p.storage_path WHERE p.booking_id=NEW.id AND p.kind IN ('before','after'))<>2 THEN RAISE EXCEPTION 'Please add before and after photos before completing Clean Solar'; END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.solar_completion_photo_guard() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER solar_completion_photo_guard BEFORE UPDATE OF status ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.solar_completion_photo_guard();
CREATE POLICY "Solar-skilled experts read eligible Solar broadcasts" ON public.bookings FOR SELECT TO authenticated USING (
 assigned_expert_id IS NULL AND status='accepted' AND public.booking_capacity_group(service_category_id,service_label)='solar' AND EXISTS(SELECT 1 FROM public.experts e WHERE e.auth_user_id=auth.uid() AND e.is_online AND e.status='active' AND e.mode=CASE WHEN bookings.is_training THEN 'TRAINING' ELSE 'LIVE' END AND public.expert_matches_group(e.id,'solar') AND (((e.current_lat IS NOT NULL AND e.current_lng IS NOT NULL AND bookings.booking_lat IS NOT NULL AND bookings.booking_lng IS NOT NULL) AND public.haversine_km(e.current_lat,e.current_lng,bookings.booking_lat,bookings.booking_lng)<=GREATEST(coalesce(bookings.current_search_radius_km,0),coalesce((SELECT broadcast_radius_km FROM public.dispatch_config LIMIT 1),5))) OR (e.zone_id IS NOT NULL AND e.zone_id=bookings.zone_id)))
);