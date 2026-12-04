\set ON_ERROR_STOP on
BEGIN;
DO $$
DECLARE
 token text:=repeat('a',48); k uuid:='00000000-0000-4000-8000-000000000001'; id text:='AD-TEST-0001'; t timestamptz:=clock_timestamp()+interval '1 day';
 p bytea:=convert_to('%PDF-example','UTF8'); a bytea:=convert_to('%PDF-annex','UTF8'); got record; n bigint;
BEGIN
 IF ad_registry.register_document(id,k,token,'Société fictive','Assistant','rules-test','pdf-test',true,p,a,t)<>id THEN RAISE EXCEPTION 'register'; END IF;
 IF ad_registry.register_document(id,k,token,'Société fictive','Assistant','rules-test','pdf-test',true,p,a,t)<>id THEN RAISE EXCEPTION 'retry'; END IF;
 SELECT count(*) INTO n FROM ad_registry.documents; IF n<>1 THEN RAISE EXCEPTION 'duplicate'; END IF;
 SELECT * INTO got FROM ad_registry.lookup_document(token);
 IF got.document_id IS DISTINCT FROM id OR got.sha256 IS DISTINCT FROM encode(public.digest(p,'sha256'),'hex') OR got.status IS DISTINCT FROM 'registered' THEN RAISE EXCEPTION 'lookup'; END IF;
 IF EXISTS(SELECT 1 FROM ad_registry.lookup_document(repeat('b',48))) OR EXISTS(SELECT 1 FROM ad_registry.lookup_document('../')) THEN RAISE EXCEPTION 'unknown token'; END IF;
 IF (SELECT token_hash FROM ad_registry.documents WHERE document_id=id)<>public.digest(token,'sha256') THEN RAISE EXCEPTION 'token hash'; END IF;
 BEGIN PERFORM ad_registry.register_document(id,k,token,'Société fictive','Assistant','rules-test','pdf-test',true,convert_to('%PDF-modified','UTF8'),a,t); RAISE EXCEPTION 'changed retry accepted'; EXCEPTION WHEN unique_violation THEN NULL; END;
 BEGIN PERFORM ad_registry.register_document('AD-TEST-0002',gen_random_uuid(),repeat('c',48),'Fictive','System','r','v',false,p,a,t); RAISE EXCEPTION 'consent bypass'; EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
 BEGIN PERFORM ad_registry.register_document('AD-TEST-0002',gen_random_uuid(),repeat('c',48),'Fictive','System','r','v',true,convert_to('bad','UTF8'),a,t); RAISE EXCEPTION 'nonpdf accepted'; EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
 SELECT * INTO got FROM ad_registry.get_private_files(k); IF got.pdf IS DISTINCT FROM p OR got.annex IS DISTINCT FROM a THEN RAISE EXCEPTION 'delivery'; END IF;
 UPDATE ad_registry.private_files SET retain_until=clock_timestamp()-interval '1 day' WHERE document_id=id;
 IF EXISTS(SELECT 1 FROM ad_registry.get_private_files(k)) THEN RAISE EXCEPTION 'expired files exposed'; END IF;
 IF ad_registry.purge_expired_files()<>1 THEN RAISE EXCEPTION 'purge'; END IF;
 IF NOT EXISTS(SELECT 1 FROM ad_registry.lookup_document(token)) THEN RAISE EXCEPTION 'registry lost'; END IF;
 IF NOT ad_registry.revoke_document(id) OR NOT ad_registry.revoke_document(id) THEN RAISE EXCEPTION 'revoke'; END IF;
 SELECT * INTO got FROM ad_registry.lookup_document(token);
 IF got.status IS DISTINCT FROM 'revoked' OR got.organization IS NOT NULL OR got.system_name IS NOT NULL THEN RAISE EXCEPTION 'revocation redaction'; END IF;
 IF ad_registry.revoke_document('AD-UNKNOWN-1') THEN RAISE EXCEPTION 'unknown revoke'; END IF;
END $$;
CREATE ROLE ad_registry_test_reader NOLOGIN;
GRANT USAGE ON SCHEMA ad_registry TO ad_registry_test_reader;
GRANT EXECUTE ON FUNCTION ad_registry.lookup_document(text) TO ad_registry_test_reader;
SET LOCAL ROLE ad_registry_test_reader;
DO $$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM ad_registry.lookup_document(repeat('a',48))) THEN RAISE EXCEPTION 'reader lookup'; END IF;
 BEGIN PERFORM * FROM ad_registry.documents; RAISE EXCEPTION 'direct table read allowed'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM ad_registry.revoke_document('AD-TEST-0001'); RAISE EXCEPTION 'reader can revoke'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
 BEGIN PERFORM * FROM ad_registry.get_private_files('00000000-0000-4000-8000-000000000001'); RAISE EXCEPTION 'reader can retrieve private files'; EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END $$;
RESET ROLE;
ROLLBACK;
\echo 'Recette PostgreSQL : OK (données fictives, transaction annulée)'
