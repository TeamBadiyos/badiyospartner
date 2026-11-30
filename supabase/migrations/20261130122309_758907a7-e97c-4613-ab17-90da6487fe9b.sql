CREATE TEMP TABLE solar_photo_guard_test (id uuid, status text, service_category_id uuid, service_label text) ON COMMIT DROP;
CREATE TRIGGER solar_photo_guard_test BEFORE UPDATE OF status ON solar_photo_guard_test FOR EACH ROW EXECUTE FUNCTION public.solar_completion_photo_guard();
DO $$
DECLARE solar_category uuid; wash_category uuid; rejected boolean := false;
BEGIN
 SELECT id INTO solar_category FROM public.service_categories WHERE slug LIKE 'solar-cleaning%' LIMIT 1;
 IF solar_category IS NULL THEN RAISE EXCEPTION 'Solar test requires an existing Solar category'; END IF;
 INSERT INTO solar_photo_guard_test VALUES ('00000000-0000-4000-8000-000000000001','in_progress',solar_category,'Clean Solar');
 BEGIN
   UPDATE solar_photo_guard_test SET status='completed' WHERE id='00000000-0000-4000-8000-000000000001';
 EXCEPTION WHEN raise_exception THEN rejected:=true;
 END;
 IF NOT rejected THEN RAISE EXCEPTION 'FAIL: Solar completion succeeded without two saved photos'; END IF;
 IF (SELECT status FROM solar_photo_guard_test WHERE id='00000000-0000-4000-8000-000000000001') <> 'in_progress' THEN RAISE EXCEPTION 'FAIL: rejected Solar completion changed status'; END IF;
 SELECT id INTO wash_category FROM public.service_categories WHERE slug LIKE 'car%' LIMIT 1;
 INSERT INTO solar_photo_guard_test VALUES ('00000000-0000-4000-8000-000000000002','in_progress',wash_category,'Car Wash');
 UPDATE solar_photo_guard_test SET status='completed' WHERE id='00000000-0000-4000-8000-000000000002';
 IF (SELECT status FROM solar_photo_guard_test WHERE id='00000000-0000-4000-8000-000000000002') <> 'completed' THEN RAISE EXCEPTION 'FAIL: Car Wash completion was changed'; END IF;
END $$;
DO $$
DECLARE rejected boolean:=false;
BEGIN
 PERFORM set_config('request.jwt.claim.sub','',true);
 PERFORM set_config('request.jwt.claims','{}',true);
 BEGIN
   PERFORM public.expert_save_booking_photo('00000000-0000-4000-8000-000000000003','before','00000000-0000-4000-8000-000000000003/before/test.jpg');
 EXCEPTION WHEN raise_exception THEN rejected:=true;
 END;
 IF NOT rejected THEN RAISE EXCEPTION 'FAIL: unauthorised photo save succeeded'; END IF;
END $$;