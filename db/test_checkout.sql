\set ON_ERROR_STOP on
BEGIN;
DO $$
DECLARE k uuid:='00000000-0000-4000-8000-000000000001'; s text:='cs_test_example0001'; n bigint;
BEGIN
 INSERT INTO ad_registry.test_orders(id) VALUES(k);
 IF NOT ad_registry.test_bind_session(k,s) THEN RAISE EXCEPTION 'bind'; END IF;
 IF ad_registry.test_bind_session(k,'cs_test_other123') THEN RAISE EXCEPTION 'rebind'; END IF;
 BEGIN PERFORM ad_registry.test_mark_paid(k,s,1,'eur'); RAISE EXCEPTION 'amount bypass'; EXCEPTION WHEN invalid_parameter_value THEN NULL; END;
 IF NOT ad_registry.test_mark_paid(k,s,8900,'eur') THEN RAISE EXCEPTION 'paid'; END IF;
 IF ad_registry.test_mark_paid(k,s,8900,'eur') THEN RAISE EXCEPTION 'duplicate'; END IF;
 SELECT count(*) INTO n FROM ad_registry.test_delivery_jobs WHERE order_id=k; IF n<>1 THEN RAISE EXCEPTION 'duplicate job'; END IF;
 IF (SELECT status FROM ad_registry.test_orders WHERE id=k)<>'paid' THEN RAISE EXCEPTION 'status'; END IF;
END $$;
ROLLBACK;
\echo 'Recette paiement test PostgreSQL : OK'
