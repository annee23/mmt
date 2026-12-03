import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeniorTrialForm } from "@/components/SeniorTrialForm";
import { isLang } from "@/lib/i18n";
import { seniorTrialPrivacy } from "@/lib/senior-trial";
import { getSettings } from "@/lib/settings";

export async function generateMetadata({ params }: PageProps<"/[lang]/senior-apply">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: lang === "ko" ? "무료 체험 수업 신청" : "Apply for a Free Trial",
    robots: { index: false, follow: false },
    alternates: { canonical: `/${lang}/senior-apply`, languages: { ko: "/ko/senior-apply", en: "/en/senior-apply" } },
  };
}

export default async function SeniorApplyPage({ params }: PageProps<"/[lang]/senior-apply">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const { privacy } = await getSettings();
  const trialPrivacy = seniorTrialPrivacy(privacy.contact_email);
  const pick = (ko: string, en: string) => (lang === "ko" ? ko : en);

  return (
    <div className="wrap py-14 md:py-24">
      <SeniorTrialForm
        lang={lang}
        privacy={{
          controller: trialPrivacy.controller,
          contactEmail: trialPrivacy.contact_email,
          purpose: pick(trialPrivacy.purpose_ko, trialPrivacy.purpose_en),
          items: pick(trialPrivacy.items_ko, trialPrivacy.items_en),
          retention: pick(trialPrivacy.retention_ko, trialPrivacy.retention_en),
          sensitivePurpose: pick(trialPrivacy.sensitive_purpose_ko, trialPrivacy.sensitive_purpose_en),
          sensitiveRetention: pick(trialPrivacy.sensitive_retention_ko, trialPrivacy.sensitive_retention_en),
          refusal: pick(trialPrivacy.refusal_ko, trialPrivacy.refusal_en),
        }}
      />
    </div>
  );
}
