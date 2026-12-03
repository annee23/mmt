import { z } from "zod";
import { crossSite, fail, json, readJson } from "@/lib/api";
import { seniorTrialPrivacy, SENIOR_TRIAL_AGE_GROUPS, SENIOR_TRIAL_EXPECTATIONS, SENIOR_TRIAL_INSTITUTION_TYPES, SENIOR_TRIAL_INTERESTS, SENIOR_TRIAL_PARTICIPANT_COUNTS, SENIOR_TRIAL_PARTICIPANT_TRAITS, SENIOR_TRIAL_TIME_SLOTS, SENIOR_TRIAL_WEEKDAYS } from "@/lib/senior-trial";
import { consentVersion } from "@/lib/application";
import { getSettings } from "@/lib/settings";
import { serviceClient } from "@/lib/supabase/clients";
import { supabaseConfigured } from "@/lib/env";

const text = (max: number) => z.string().trim().max(max).optional().default("");
const schema = z.object({
  institution_name: z.string().trim().min(1).max(200),
  institution_location: z.string().trim().min(1).max(200),
  institution_type: z.enum(SENIOR_TRIAL_INSTITUTION_TYPES),
  contact_person: z.string().trim().min(2).max(200),
  contact: z.string().trim().min(3).max(200),
  contact_email: z.string().trim().email().max(254),
  expected_participants: z.enum(SENIOR_TRIAL_PARTICIPANT_COUNTS),
  age_groups: z.array(z.enum(SENIOR_TRIAL_AGE_GROUPS)).min(1).max(3),
  participant_traits: z.array(z.enum(SENIOR_TRIAL_PARTICIPANT_TRAITS)).max(4).default([]),
  expectations: z.array(z.enum(SENIOR_TRIAL_EXPECTATIONS)).max(4).default([]),
  preferred_days: z.array(z.enum(SENIOR_TRIAL_WEEKDAYS)).min(1).max(5),
  preferred_time: z.enum(SENIOR_TRIAL_TIME_SLOTS),
  preferred_date: text(300),
  regular_program_interest: z.enum(SENIOR_TRIAL_INTERESTS),
  inquiry: text(3000),
  consent_privacy: z.literal(true),
  consent_sensitive: z.boolean().default(false),
  lang: z.enum(["ko", "en"]).default("ko"),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  if (crossSite(req)) return fail(403, "forbidden_origin");
  if (!supabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return fail(503, "not_configured");

  const body = await readJson(req, 20_000);
  if (!body) return fail(400, "invalid_body");
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail(400, "validation", { fields: parsed.error.issues.map((issue) => issue.path.join(".")) });

  const { website: honeypot, ...input } = parsed.data;
  if (honeypot) return json({ ok: true, inquiry_no: "ST-0000-00000" });
  if (input.participant_traits.length > 0 && !input.consent_sensitive) {
    return fail(400, "validation", { fields: ["consent_sensitive"] });
  }

  const { privacy } = await getSettings();
  const { data, error } = await serviceClient().rpc("submit_senior_trial_inquiry", {
    p: {
      ...input,
      contact_email: input.contact_email.toLowerCase(),
      consent_version: consentVersion(seniorTrialPrivacy(privacy.contact_email)),
    },
  });
  if (error) {
    if (error.message.includes("sensitive_consent_required")) {
      return fail(400, "validation", { fields: ["consent_sensitive"] });
    }
    console.error("submit_senior_trial_inquiry failed", error);
    return fail(500, "server_error");
  }

  return json({ ok: true, inquiry_no: data.inquiry_no });
}
