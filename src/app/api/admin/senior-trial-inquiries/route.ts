import { fail, json } from "@/lib/api";
import { withAdmin } from "@/lib/admin";
import { SENIOR_TRIAL_STATUSES } from "@/lib/senior-trial";

export const GET = withAdmin({}, async (req, ctx) => {
  const search = new URL(req.url).searchParams;
  const page = Math.max(1, Number(search.get("page")) || 1);
  const size = Math.min(100, Math.max(10, Number(search.get("size")) || 30));
  const status = search.get("status");
  if (status && !SENIOR_TRIAL_STATUSES.includes(status as (typeof SENIOR_TRIAL_STATUSES)[number])) {
    return fail(400, "validation");
  }

  let query = ctx.db
    .from("senior_trial_inquiries")
    .select("id, inquiry_no, created_at, institution_name, institution_type, contact_person, contact, contact_email, expected_participants, status", { count: "exact" })
    .order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  const { data, count, error } = await query.range((page - 1) * size, page * size - 1);
  if (error) return fail(500, "query_failed");
  return json({ ok: true, rows: data ?? [], total: count ?? 0, page, size });
});
