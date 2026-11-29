BEGIN;
CREATE TABLE ad_demo.render_quota (
 singleton boolean PRIMARY KEY DEFAULT true CHECK(singleton),
 window_start timestamptz NOT NULL,
 attempts integer NOT NULL CHECK(attempts BETWEEN 1 AND 10)
);
REVOKE ALL ON ad_demo.render_quota FROM PUBLIC;
CREATE FUNCTION ad_demo.reserve_render() RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,ad_demo AS $$
DECLARE n integer;
BEGIN
 PERFORM pg_advisory_xact_lock(126221,7814);
 INSERT INTO ad_demo.render_quota(singleton,window_start,attempts) VALUES(true,clock_timestamp(),1)
 ON CONFLICT(singleton) DO UPDATE SET
 window_start=CASE WHEN ad_demo.render_quota.window_start<=clock_timestamp()-interval '1 hour' THEN clock_timestamp() ELSE ad_demo.render_quota.window_start END,
 attempts=CASE WHEN ad_demo.render_quota.window_start<=clock_timestamp()-interval '1 hour' THEN 1 ELSE ad_demo.render_quota.attempts+1 END
 WHERE ad_demo.render_quota.window_start<=clock_timestamp()-interval '1 hour' OR ad_demo.render_quota.attempts<10
 RETURNING attempts INTO n;
 RETURN n IS NOT NULL;
END $$;
REVOKE ALL ON FUNCTION ad_demo.reserve_render() FROM PUBLIC;
COMMIT;
