-- Test registry only, isolated from commercial issuance. Never run on another project's database.
BEGIN;
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;
CREATE SCHEMA ad_demo;
REVOKE ALL ON SCHEMA ad_demo FROM PUBLIC;
CREATE TABLE ad_demo.records (
 token_hash bytea PRIMARY KEY CHECK(octet_length(token_hash)=32),
 document_id text NOT NULL UNIQUE CHECK(document_id ~ '^AD-DEMO-[A-Z0-9-]{1,40}$'),
 issued_date date NOT NULL,
 organization text NOT NULL CHECK(length(btrim(organization)) BETWEEN 1 AND 120 AND organization ~* 'ficti(f|ve)'),
 system_name text NOT NULL CHECK(length(btrim(system_name)) BETWEEN 1 AND 120),
 pdf_sha256 text NOT NULL CHECK(pdf_sha256 ~ '^[a-f0-9]{64}$'),
 expires_at timestamptz NOT NULL
);
REVOKE ALL ON ALL TABLES IN SCHEMA ad_demo FROM PUBLIC;
CREATE FUNCTION ad_demo.store_record(p_token text,p_document_id text,p_issued_date date,p_organization text,p_system text,p_sha256 text,p_consent boolean)
 RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_demo AS $$
BEGIN
 IF p_consent IS DISTINCT FROM true OR p_token IS NULL OR p_token !~ '^[a-f0-9]{48}$'
 OR p_issued_date IS DISTINCT FROM (clock_timestamp() AT TIME ZONE 'UTC')::date
 THEN RAISE EXCEPTION 'Invalid demo record' USING ERRCODE='22023'; END IF;
 -- Serialize capacity checks across instances. This is a storage cap, not request throttling.
 PERFORM pg_advisory_xact_lock(126221,7813);
 DELETE FROM ad_demo.records WHERE expires_at<=clock_timestamp();
 IF (SELECT count(*) FROM ad_demo.records)>=30 THEN
  RAISE EXCEPTION 'Demo capacity reached' USING ERRCODE='54000';
 END IF;
 INSERT INTO ad_demo.records(token_hash,document_id,issued_date,organization,system_name,pdf_sha256,expires_at)
 VALUES(public.digest(p_token,'sha256'),p_document_id,p_issued_date,btrim(p_organization),btrim(p_system),p_sha256,clock_timestamp()+interval '1 hour');
 RETURN p_document_id;
END $$;
CREATE FUNCTION ad_demo.lookup_record(p_token text)
 RETURNS TABLE(document_id text,issued_date date,organization text,system_name text,sha256 text,status text)
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=pg_catalog,ad_demo AS $$
BEGIN
 IF p_token IS NULL OR p_token !~ '^[a-f0-9]{48}$' THEN RETURN; END IF;
 RETURN QUERY SELECT r.document_id,r.issued_date,r.organization,r.system_name,r.pdf_sha256,'demo'::text
 FROM ad_demo.records r WHERE r.token_hash=public.digest(p_token,'sha256') AND r.expires_at>statement_timestamp();
END $$;
CREATE FUNCTION ad_demo.purge_expired() RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_demo AS $$
DECLARE n bigint; BEGIN DELETE FROM ad_demo.records WHERE expires_at<=clock_timestamp(); GET DIAGNOSTICS n=ROW_COUNT; RETURN n; END $$;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA ad_demo FROM PUBLIC;
COMMIT;
