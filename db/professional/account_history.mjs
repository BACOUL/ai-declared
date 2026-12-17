// Disposable registry only. Use one reader per authenticated transaction.
// Never accept an identity or pagination cursor from the caller.
export function accountHistory(client, pageSize = 20) {
  let cursor = null;

  async function systems() {
    const {rows} = await client.query(`
      select s.organization_id, s.id as system_id, o.display_name as organization_name,
             s.display_name as system_name, s.archived_at is not null as archived
      from ad_professional.systems s
      join ad_professional.organizations o on o.id = s.organization_id
      where current_user = 'authenticated'
      order by o.display_name, o.id, s.display_name, s.id`);
    return rows;
  }

  async function page({organization_id: org, system_id: system}, more = false) {
    const continuing = more && cursor && cursor.org === org && cursor.system === system;
    if (continuing && cursor.done) return [];
    const before = continuing ? cursor.before : null;
    cursor = null;
    const {rows} = await client.query(`
      select version_number as "number", to_char(reference_date, 'YYYY-MM-DD') as "date",
             upper(document_language) as "language"
      from ad_professional.version_history($1, $2, $3, $4)
      where current_user = 'authenticated' order by version_number desc`, [org, system, before, pageSize]);
    cursor = {org, system, done: rows.length < pageSize, before: rows.at(-1)?.number};
    return rows;
  }

  return {systems, page};
}
