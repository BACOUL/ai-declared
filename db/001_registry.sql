-- Migration de préparation. Exécuter uniquement dans une base de test dédiée.
BEGIN;
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;
CREATE SCHEMA ad_registry;
REVOKE ALL ON SCHEMA ad_registry FROM PUBLIC;
CREATE TABLE ad_registry.documents (
  document_id text PRIMARY KEY CHECK (document_id ~ '^AD-[A-Z0-9-]{8,64}$' AND document_id NOT LIKE 'AD-DEMO-%'),
  issuance_key uuid NOT NULL UNIQUE,
  token_hash bytea NOT NULL UNIQUE CHECK (octet_length(token_hash)=32),
  issued_at timestamptz NOT NULL DEFAULT clock_timestamp(),
  pdf_sha256 bytea NOT NULL CHECK(octet_length(pdf_sha256)=32),
  annex_sha256 bytea NOT NULL CHECK(octet_length(annex_sha256)=32),
  public_consent boolean NOT NULL CHECK(public_consent),
  organization text NOT NULL CHECK(length(btrim(organization)) BETWEEN 1 AND 120),
  system_name text NOT NULL CHECK(length(btrim(system_name)) BETWEEN 1 AND 120),
  ruleset_version text NOT NULL CHECK(length(btrim(ruleset_version)) BETWEEN 1 AND 80),
  template_version text NOT NULL CHECK(length(btrim(template_version)) BETWEEN 1 AND 80),
  status text NOT NULL DEFAULT 'registered' CHECK(status IN ('registered','revoked')),
  revoked_at timestamptz,
  CHECK ((status='registered' AND revoked_at IS NULL) OR (status='revoked' AND revoked_at IS NOT NULL))
);
CREATE TABLE ad_registry.private_files (
 document_id text PRIMARY KEY REFERENCES ad_registry.documents(document_id) ON DELETE CASCADE,
 pdf bytea NOT NULL CHECK(octet_length(pdf) BETWEEN 5 AND 5242880),
 annex bytea NOT NULL CHECK(octet_length(annex) BETWEEN 5 AND 5242880),
 retain_until timestamptz NOT NULL
);
REVOKE ALL ON ALL TABLES IN SCHEMA ad_registry FROM PUBLIC;
-- Caller must be a trusted issuance worker, never the browser.
-- Payment authorization, final render and consent collection are upstream gates.
CREATE FUNCTION ad_registry.register_document(
 p_document_id text,p_issuance_key uuid,p_token text,p_organization text,p_system text,
 p_ruleset text,p_template text,p_consent boolean,p_pdf bytea,p_annex bytea,p_retain_until timestamptz
) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_registry AS $$
DECLARE d ad_registry.documents%ROWTYPE; token_digest bytea; pdf_digest bytea; annex_digest bytea;
BEGIN
 IF p_consent IS DISTINCT FROM true OR p_token IS NULL OR p_token !~ '^[a-f0-9]{48}$'
 OR p_pdf IS NULL OR p_annex IS NULL OR substring(p_pdf from 1 for 5)<>convert_to('%PDF-','UTF8')
 OR substring(p_annex from 1 for 5)<>convert_to('%PDF-','UTF8')
 OR octet_length(p_pdf)>5242880 OR octet_length(p_annex)>5242880
 OR p_retain_until IS NULL OR p_retain_until<=clock_timestamp()
 OR p_retain_until>clock_timestamp()+interval '30 days' THEN
  RAISE EXCEPTION 'Invalid issuance inputs' USING ERRCODE='22023';
 END IF;
 token_digest:=public.digest(p_token,'sha256'); pdf_digest:=public.digest(p_pdf,'sha256'); annex_digest:=public.digest(p_annex,'sha256');
 INSERT INTO ad_registry.documents(document_id,issuance_key,token_hash,organization,system_name,ruleset_version,template_version,public_consent,pdf_sha256,annex_sha256)
 VALUES(p_document_id,p_issuance_key,token_digest,btrim(p_organization),btrim(p_system),p_ruleset,p_template,true,pdf_digest,annex_digest)
 ON CONFLICT(issuance_key) DO NOTHING;
 IF FOUND THEN
   INSERT INTO ad_registry.private_files(document_id,pdf,annex,retain_until) VALUES(p_document_id,p_pdf,p_annex,p_retain_until);
   RETURN p_document_id;
 END IF;
 SELECT * INTO STRICT d FROM ad_registry.documents WHERE issuance_key=p_issuance_key;
 IF d.document_id IS DISTINCT FROM p_document_id OR d.token_hash IS DISTINCT FROM token_digest
 OR d.pdf_sha256 IS DISTINCT FROM pdf_digest OR d.annex_sha256 IS DISTINCT FROM annex_digest
 OR d.organization IS DISTINCT FROM btrim(p_organization) OR d.system_name IS DISTINCT FROM btrim(p_system)
 OR d.ruleset_version IS DISTINCT FROM p_ruleset OR d.template_version IS DISTINCT FROM p_template
 OR d.status<>'registered' THEN
   RAISE EXCEPTION 'Issuance conflict' USING ERRCODE='23505';
 END IF;
 -- Retry returns the existing document; does not restore expired files or extend retention.
 RETURN d.document_id;
END $$;
CREATE FUNCTION ad_registry.lookup_document(p_token text)
 RETURNS TABLE(document_id text,issued_at timestamptz,organization text,system_name text,sha256 text,status text)
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=pg_catalog,ad_registry AS $$
BEGIN
 IF p_token IS NULL OR p_token !~ '^[a-f0-9]{48}$' THEN RETURN; END IF;
 RETURN QUERY SELECT d.document_id,d.issued_at,
 CASE WHEN d.status='registered' THEN d.organization ELSE NULL END,
 CASE WHEN d.status='registered' THEN d.system_name ELSE NULL END,
 encode(d.pdf_sha256,'hex'),d.status FROM ad_registry.documents d
 WHERE d.token_hash=public.digest(p_token,'sha256') AND d.public_consent;
END $$;
CREATE FUNCTION ad_registry.revoke_document(p_document_id text)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_registry AS $$
BEGIN
 UPDATE ad_registry.documents SET status='revoked',revoked_at=coalesce(revoked_at,clock_timestamp()) WHERE document_id=p_document_id;
 RETURN FOUND;
END $$;
-- Internal worker only. Owner authorization is required in the future application layer.
CREATE FUNCTION ad_registry.get_private_files(p_issuance_key uuid)
 RETURNS TABLE(pdf bytea,annex bytea) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=pg_catalog,ad_registry AS $$
 SELECT f.pdf,f.annex FROM ad_registry.private_files f JOIN ad_registry.documents d USING(document_id)
 WHERE d.issuance_key=p_issuance_key AND d.status='registered' AND f.retain_until>statement_timestamp();
$$;
CREATE FUNCTION ad_registry.purge_expired_files() RETURNS bigint
 LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_registry AS $$
 DECLARE deleted bigint;
 BEGIN DELETE FROM ad_registry.private_files WHERE retain_until<=clock_timestamp(); GET DIAGNOSTICS deleted=ROW_COUNT; RETURN deleted; END $$;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA ad_registry FROM PUBLIC;
COMMIT;
