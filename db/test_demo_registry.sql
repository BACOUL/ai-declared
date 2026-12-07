\set ON_ERROR_STOP on
BEGIN;
DO $$
DECLARE t text:=repeat('a',48); id text:='AD-DEMO-TEST-1'; d date:=(clock_timestamp() AT TIME ZONE 'UTC')::date; h text:=repeat('b',64); r record;
BEGIN
 IF ad_demo.store_record(t,id,d,'Organisation fictive','Assistant fictif',h,true)<>id THEN RAISE EXCEPTION 'store'; END IF;
 SELECT * INTO r FROM ad_demo.lookup_record(t);
 IF r.document_id IS DISTINCT FROM id OR r.sha256 IS DISTINCT FROM h OR r.status IS DISTINCT FROM 'demo' THEN RAISE EXCEPTION 'lookup'; END IF;
 IF (SELECT token_hash FROM ad_demo.records WHERE document_id=id) IS DISTINCT FROM public.digest(t,'sha256') THEN RAISE EXCEPTION 'hash'; END IF;
 IF EXISTS(SELECT 1 FROM ad_demo.lookup_record('../')) OR EXISTS(SELECT 1 FROM ad_demo.lookup_record(repeat('c',48))) THEN RAISE EXCEPTION 'unknown'; END IF;
 BEGIN PERFORM ad_demo.store_record(repeat('d',48),'AD-DEMO-2',d,'Fictive','System',h,false); RAISE EXCEPTION 'consent bypass'; EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
 BEGIN PERFORM ad_demo.store_record(repeat('d',48),'AD-LIVE-2',d,'Fictive','System',h,true); RAISE EXCEPTION 'commercial id accepted'; EXCEPTION WHEN check_violation THEN NULL; END;
 BEGIN PERFORM ad_demo.store_record(repeat('d',48),'AD-DEMO-2',d,'Entreprise','System',h,true); RAISE EXCEPTION 'non fictional identity'; EXCEPTION WHEN check_violation THEN NULL; END;
 BEGIN PERFORM ad_demo.store_record(t,'AD-DEMO-2',d,'Fictive','System',h,true); RAISE EXCEPTION 'duplicate token'; EXCEPTION WHEN unique_violation THEN NULL; END;
 FOR i IN 2..30 LOOP
  PERFORM ad_demo.store_record(lpad(to_hex(i),48,'0'),'AD-DEMO-CAP-'||i,d,'Fictive','System',h,true);
 END LOOP;
 BEGIN PERFORM ad_demo.store_record(repeat('f',48),'AD-DEMO-OVER',d,'Fictive','System',h,true); RAISE EXCEPTION 'cap bypass'; EXCEPTION WHEN SQLSTATE '54000' THEN NULL; END;
 UPDATE ad_demo.records SET expires_at=clock_timestamp()-interval '1 second' WHERE document_id=id;
 IF EXISTS(SELECT 1 FROM ad_demo.lookup_record(t)) THEN RAISE EXCEPTION 'expired record exposed'; END IF;
 IF ad_demo.purge_expired()<>1 THEN RAISE EXCEPTION 'purge'; END IF;
 PERFORM ad_demo.store_record(t,id,d,'Fictive','System',h,true);
END $$;
CREATE ROLE ad_demo_test_reader NOLOGIN;
GRANT USAGE ON SCHEMA ad_demo TO ad_demo_test_reader;
GRANT EXECUTE ON FUNCTION ad_demo.lookup_record(text) TO ad_demo_test_reader;
SET LOCAL ROLE ad_demo_test_reader;
DO $$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM ad_demo.lookup_record(repeat('a',48))) THEN RAISE EXCEPTION 'read'; END IF;
 BEGIN PERFORM * FROM ad_demo.records; RAISE EXCEPTION 'direct access'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM ad_demo.purge_expired(); RAISE EXCEPTION 'purge allowed'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM ad_demo.store_record(repeat('c',48),'AD-DEMO-OTHER',current_date,'Fictive','System',repeat('c',64),true); RAISE EXCEPTION 'write allowed'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
ROLLBACK;
\echo 'Registre de démonstration isolé : OK'
