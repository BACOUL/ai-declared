#!/usr/bin/env bash
# CI only. No host ports, external connections or persistent volumes on the target.
set -euo pipefail
: "${PG_CONTAINER:?missing disposable PostgreSQL service}"
: "${RUNNER_TEMP:?missing temporary directory}"
source_db() {
  docker exec "$PG_CONTAINER" psql -XAt -U ad_test -d ad_backup_fixture -v ON_ERROR_STOP=1 "$@"
}
image=$(docker inspect --format '{{.Image}}' "$PG_CONTAINER")
target=$(docker run --rm -d --network none --tmpfs /var/lib/postgresql/data:rw \
  -e POSTGRES_USER=ad_test -e POSTGRES_DB=ad_restore_test \
  -e POSTGRES_PASSWORD=ad_disposable_only "$image")
trap 'docker rm -f "$target" >/dev/null 2>&1 || true' EXIT
target_db() {
  docker exec -i "$target" psql -XAt -U ad_test -d ad_restore_test -v ON_ERROR_STOP=1 "$@"
}
# The temporary initdb server only listens on a socket. Wait for the final server.
for attempt in {1..60}; do
  if docker exec "$target" pg_isready -h 127.0.0.1 -U ad_test -d ad_restore_test -q; then
    break
  fi
  if [[ $attempt == 60 ]]; then echo "Fresh database unavailable" >&2; exit 1; fi
  sleep 1
done

# Rebuild only the fixture roles. Never import cluster-wide accounts or passwords.
target_db --single-transaction -f - <<'SQL'
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create role ad_version_writer nologin inherit nobypassrls;
grant authenticated to ad_version_writer;
SQL
roles="select rolname,rolsuper,rolinherit,rolcreaterole,rolcreatedb,rolcanlogin,
              rolreplication,rolbypassrls,pg_has_role(rolname,'authenticated','USAGE'),
              pg_has_role(rolname,'ad_version_writer','MEMBER')
       from pg_roles where rolname in ('anon','authenticated','service_role','ad_version_writer')
       order by rolname"
source_db -c "$roles" > "$RUNNER_TEMP/source_roles.txt"
target_db -c "$roles" > "$RUNNER_TEMP/restored_roles.txt"
diff -u "$RUNNER_TEMP/source_roles.txt" "$RUNNER_TEMP/restored_roles.txt"

docker exec "$PG_CONTAINER" pg_dump -U ad_test -Fc ad_backup_fixture |
  docker exec -i "$target" pg_restore -U ad_test --single-transaction -d ad_restore_test
target_db -c 'select row_to_json(v) from ad_professional.assessment_versions v order by organization_id,system_id,version_number' \
  > "$RUNNER_TEMP/fresh_versions.jsonl"
diff -u "$RUNNER_TEMP/ad_backup_fixture.jsonl" "$RUNNER_TEMP/fresh_versions.jsonl"
target_db -f - < db/professional/test_restore.sql
echo 'Fresh cluster restore, roles, history and version append OK'
