-- Test only: no production order or payment. Dedicated schema and role required.
BEGIN;
CREATE TABLE ad_registry.test_orders (
 id uuid PRIMARY KEY,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','paid')),
 stripe_session_id text UNIQUE CHECK(stripe_session_id ~ '^cs_test_[a-zA-Z0-9_]{8,200}$'),
 amount integer NOT NULL DEFAULT 8900 CHECK(amount=8900),
 currency text NOT NULL DEFAULT 'eur' CHECK(currency='eur'),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 paid_at timestamptz,
 CHECK((status='pending' AND paid_at IS NULL) OR (status='paid' AND paid_at IS NOT NULL AND stripe_session_id IS NOT NULL))
);
CREATE TABLE ad_registry.test_delivery_jobs (
 order_id uuid PRIMARY KEY REFERENCES ad_registry.test_orders(id),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
REVOKE ALL ON ad_registry.test_orders,ad_registry.test_delivery_jobs FROM PUBLIC;
CREATE FUNCTION ad_registry.test_bind_session(p_id uuid,p_session text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_registry AS $$
BEGIN
 IF p_session IS NULL OR p_session !~ '^cs_test_[a-zA-Z0-9_]{8,200}$' THEN RAISE EXCEPTION 'Invalid test session' USING ERRCODE='22023'; END IF;
 UPDATE ad_registry.test_orders SET stripe_session_id=p_session WHERE id=p_id AND status='pending' AND (stripe_session_id IS NULL OR stripe_session_id=p_session);
 RETURN FOUND;
END $$;
CREATE FUNCTION ad_registry.test_mark_paid(p_id uuid,p_session text,p_amount integer,p_currency text)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_registry AS $$
DECLARE o ad_registry.test_orders%ROWTYPE;
BEGIN
 SELECT * INTO o FROM ad_registry.test_orders WHERE id=p_id FOR UPDATE;
 IF NOT FOUND OR o.stripe_session_id IS DISTINCT FROM p_session OR p_session IS NULL OR p_amount IS DISTINCT FROM o.amount OR p_currency IS DISTINCT FROM o.currency THEN RAISE EXCEPTION 'Payment proof mismatch' USING ERRCODE='22023'; END IF;
 IF o.status='paid' THEN RETURN false; END IF;
 UPDATE ad_registry.test_orders SET status='paid',paid_at=clock_timestamp() WHERE id=p_id;
 INSERT INTO ad_registry.test_delivery_jobs(order_id) VALUES(p_id);
 RETURN true;
END $$;
REVOKE ALL ON FUNCTION ad_registry.test_bind_session(uuid,text),ad_registry.test_mark_paid(uuid,text,integer,text) FROM PUBLIC;
COMMIT;
