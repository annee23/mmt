import { z } from "zod";
import { fail, json } from "@/lib/api";
import { audit, withAdmin } from "@/lib/admin";

const UUID = z.uuid();

export const GET = withAdmin({ sensitive: true }, async (_req, ctx, { id }) => {
  if (!UUID.safeParse(id).success) return fail(404, "not_found");
  const { data, error } = await ctx.db
    .from("senior_trial_inquiry_sensitive_details")
    .select("participant_traits, created_at")
    .eq("inquiry_id", id)
    .maybeSingle();
  if (error) return fail(500, "query_failed");
  await audit(ctx, "view_sensitive", "senior_trial_inquiries", id);
  return json({ ok: true, details: data });
});

export const DELETE = withAdmin({ sensitive: true, owner: true }, async (_req, ctx, { id }) => {
  if (!UUID.safeParse(id).success) return fail(404, "not_found");
  const { data, error } = await ctx.db
    .from("senior_trial_inquiry_sensitive_details")
    .delete()
    .eq("inquiry_id", id)
    .select("inquiry_id");
  if (error) return fail(500, "delete_failed");
  if (data?.length) await audit(ctx, "delete_sensitive", "senior_trial_inquiries", id);
  return json({ ok: true, deleted: data?.length ?? 0 });
});
