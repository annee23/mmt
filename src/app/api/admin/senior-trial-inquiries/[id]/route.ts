import { z } from "zod";
import { fail, json, readJson } from "@/lib/api";
import { audit, withAdmin } from "@/lib/admin";
import { SENIOR_TRIAL_STATUSES } from "@/lib/senior-trial";

const UUID = z.uuid();

export const GET = withAdmin({}, async (_req, ctx, { id }) => {
  if (!UUID.safeParse(id).success) return fail(404, "not_found");
  const { data, error } = await ctx.db
    .from("senior_trial_inquiries")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) return fail(500, "query_failed");
  if (!data) return fail(404, "not_found");
  return json({ ok: true, inquiry: data });
});

const patchSchema = z.object({
  status: z.enum(SENIOR_TRIAL_STATUSES).optional(),
  internal_memo: z.string().max(5000).optional(),
});

export const PATCH = withAdmin({ write: true }, async (req, ctx, { id }) => {
  if (!UUID.safeParse(id).success) return fail(404, "not_found");
  const parsed = patchSchema.safeParse(await readJson(req, 10_000));
  if (!parsed.success || Object.keys(parsed.data).length === 0) return fail(400, "validation");

  const { data: before, error: readError } = await ctx.db
    .from("senior_trial_inquiries")
    .select("status")
    .eq("id", id)
    .maybeSingle();
  if (readError) return fail(500, "query_failed");
  if (!before) return fail(404, "not_found");

  const { data, error } = await ctx.db
    .from("senior_trial_inquiries")
    .update(parsed.data)
    .eq("id", id)
    .select("id, status, internal_memo, updated_at")
    .maybeSingle();
  if (error) return fail(500, "update_failed");
  if (!data) return fail(403, "forbidden");

  await audit(ctx, "senior_trial_inquiry_update", "senior_trial_inquiries", id, {
    status_changed: parsed.data.status !== undefined && parsed.data.status !== before.status,
    memo_updated: parsed.data.internal_memo !== undefined,
  });
  return json({ ok: true, inquiry: data });
});
