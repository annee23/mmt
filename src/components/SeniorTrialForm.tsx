"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  SENIOR_TRIAL_AGE_GROUPS,
  SENIOR_TRIAL_EXPECTATIONS,
  SENIOR_TRIAL_INSTITUTION_TYPES,
  SENIOR_TRIAL_INTERESTS,
  SENIOR_TRIAL_LABELS,
  SENIOR_TRIAL_PARTICIPANT_COUNTS,
  SENIOR_TRIAL_PARTICIPANT_TRAITS,
  SENIOR_TRIAL_TIME_SLOTS,
  SENIOR_TRIAL_WEEKDAYS,
} from "@/lib/senior-trial";

type Lang = "ko" | "en";
type ParticipantTrait = (typeof SENIOR_TRIAL_PARTICIPANT_TRAITS)[number];
type Values = {
  institution_name: string;
  institution_location: string;
  institution_type: string;
  contact_person: string;
  contact: string;
  contact_email: string;
  expected_participants: string;
  age_groups: string[];
  participant_traits: string[];
  expectations: string[];
  preferred_days: string[];
  preferred_time: string;
  preferred_date: string;
  regular_program_interest: string;
  inquiry: string;
  consent_privacy: boolean;
  consent_sensitive: boolean;
};
type ArrayField = "age_groups" | "participant_traits" | "expectations" | "preferred_days";
type Choice = { value: string; label: string };
type Privacy = {
  controller: string;
  contactEmail: string;
  purpose: string;
  items: string;
  retention: string;
  sensitivePurpose: string;
  sensitiveRetention: string;
  refusal: string;
};

const EMPTY: Values = {
  institution_name: "",
  institution_location: "",
  institution_type: "",
  contact_person: "",
  contact: "",
  contact_email: "",
  expected_participants: "",
  age_groups: [],
  participant_traits: [],
  expectations: [],
  preferred_days: [],
  preferred_time: "",
  preferred_date: "",
  regular_program_interest: "",
  inquiry: "",
  consent_privacy: false,
  consent_sensitive: false,
};

const COPY = {
  ko: {
    eyebrow: "SENIOR MUSIC THERAPY · FREE TRIAL",
    title: "무료 체험 수업 신청",
    intro:
      "요양원·주야간보호센터·복지관 어르신을 위한 음악치료 무료 체험 수업(1회, 30분)을 신청받습니다. 회상, 장기기억, 감정표현, 호흡, 감각을 깨우는 그룹 세션입니다. 체험 후 정규 프로그램(주 1회, 회당 45분)을 원하시면 기관 상황에 맞춰 따로 상담해 드립니다.",
    practitioner: "메디컬음악치료사 진사랑 · @medicalmusictherapist.sarang",
    required: "필수",
    optional: "선택",
    fields: {
      institution_name: "기관명",
      institution_location: "기관 위치",
      institution_type: "기관 유형",
      contact_person: "담당자 성함과 직책",
      contact: "연락처 (전화번호/이메일주소)",
      contact_email: "이메일",
      expected_participants: "참여 예상 인원",
      age_groups: "주요 연령대",
      participant_traits: "참여 어르신 특성 (해당 항목 모두)",
      expectations: "체험 수업에서 기대하는 점",
      preferred_days: "희망 요일",
      preferred_time: "희망시간대",
      preferred_date: "희망 날짜·요일",
      regular_program_interest: "정규프로그램 (주 1회 45분)에도 관심이 있으신가요?",
      inquiry: "문의사항",
    },
    examples: {
      contact_person: "예: 홍길동 사회복지사",
      preferred_date: "예: 11월 셋째 주 화요일",
      inquiry: "개별 어르신의 건강·개인정보는 적지 말아 주세요.",
    },
    choose: "선택해 주세요",
    privacyTitle: "개인정보 수집·이용 동의 (필수)",
    privacyAgree: "개인정보 수집·이용에 동의합니다.",
    sensitiveTitle: "참여 어르신 특성 수집·이용 동의 (선택)",
    sensitiveAgree: "참여 어르신 특성 수집·이용에 별도로 동의합니다.",
    sensitiveHint: "특성 항목을 선택하면 별도 동의가 필요합니다. 동의하지 않으면 특성 항목을 선택하지 않고 신청할 수 있습니다.",
    submit: "무료 체험 신청하기",
    submitting: "접수 중…",
    successTitle: "신청이 접수되었습니다",
    successBody: "담당자가 신청 내용을 확인한 뒤 연락드리겠습니다.",
    inquiryNo: "접수번호",
    home: "시니어 프로그램으로 돌아가기",
    requiredError: "필수 항목을 확인해 주세요.",
    invalidEmail: "이메일 주소를 확인해 주세요.",
    consentError: "개인정보 수집·이용에 동의해 주세요.",
    sensitiveError: "참여 어르신 특성에 동의하거나 해당 항목 선택을 해제해 주세요.",
    requestError: "신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.",
  },
  en: {
    eyebrow: "SENIOR MUSIC THERAPY · FREE TRIAL",
    title: "Apply for a Free Trial",
    intro:
      "We offer a free 30-minute music therapy group session for older adults at care homes, day-care centers, and welfare centers. The session explores reminiscence, long-term memory, emotional expression, breathing, and sensory engagement. If you are interested in a regular 45-minute weekly program, we can discuss arrangements for your institution after the trial.",
    practitioner: "Medical music therapist Jin Sarang · @medicalmusictherapist.sarang",
    required: "Required",
    optional: "Optional",
    fields: {
      institution_name: "Institution name",
      institution_location: "Institution location",
      institution_type: "Institution type",
      contact_person: "Contact person's name and title",
      contact: "Contact details (phone/email)",
      contact_email: "Email address",
      expected_participants: "Expected number of participants",
      age_groups: "Main age groups",
      participant_traits: "Participant characteristics (select all that apply)",
      expectations: "What do you hope to gain from the trial?",
      preferred_days: "Preferred weekdays",
      preferred_time: "Preferred time",
      preferred_date: "Preferred date and weekday",
      regular_program_interest: "Are you interested in a regular weekly 45-minute program?",
      inquiry: "Questions or notes",
    },
    examples: {
      contact_person: "e.g. Alex Kim, social worker",
      preferred_date: "e.g. Tuesday in the third week of November",
      inquiry: "Please do not include individual health or identifying details.",
    },
    choose: "Please select",
    privacyTitle: "Personal information collection and use (required)",
    privacyAgree: "I agree to the collection and use of personal information.",
    sensitiveTitle: "Participant characteristics (optional separate consent)",
    sensitiveAgree: "I separately consent to the collection and use of participant characteristics.",
    sensitiveHint: "Selecting any characteristic requires separate consent. You can apply without selecting these details.",
    submit: "Submit free-trial inquiry",
    submitting: "Submitting…",
    successTitle: "Your inquiry has been received",
    successBody: "We will review your request and contact you.",
    inquiryNo: "Reference",
    home: "Back to senior program",
    requiredError: "Please complete the required fields.",
    invalidEmail: "Please enter a valid email address.",
    consentError: "Please agree to the collection and use of personal information.",
    sensitiveError: "Please consent to sharing participant characteristics or clear those selections.",
    requestError: "We could not submit your inquiry. Please try again shortly.",
  },
} as const;

function choices<T extends string>(values: readonly T[], labels: Record<T, string>): Choice[] {
  return values.map((value) => ({ value, label: labels[value] }));
}

function CheckGroup({
  id,
  label,
  required,
  requiredText,
  optionalText,
  options,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  required: boolean;
  requiredText: string;
  optionalText: string;
  options: Choice[];
  value: string[];
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset id={`field-${id}`} tabIndex={-1} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="field-label">{label} <span className="text-xs text-brown/55">· {required ? requiredText : optionalText}</span></legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {options.map((option, index) => (
          <label key={option.value} className="choice">
            <input
              id={`field-${id}-${index}`}
              type="checkbox"
              checked={value.includes(option.value)}
              onChange={() => onChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && <p id={`${id}-error`} className="error-text mt-2">{error}</p>}
    </fieldset>
  );
}

export function SeniorTrialForm({ lang, privacy }: { lang: Lang; privacy: Privacy }) {
  const copy = COPY[lang];
  const labels = SENIOR_TRIAL_LABELS[lang];
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [inquiryNo, setInquiryNo] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);

  const setText = (key: Exclude<keyof Values, ArrayField | "consent_privacy" | "consent_sensitive">, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };
  const toggle = (key: ArrayField, value: string) => {
    setValues((current) => ({
      ...current,
      [key]: current[key].includes(value) ? current[key].filter((item) => item !== value) : [...current[key], value],
    }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };
  const setConsent = (key: "consent_privacy" | "consent_sensitive", value: boolean) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    for (const key of ["institution_name", "institution_location", "institution_type", "contact_person", "contact", "contact_email", "expected_participants", "preferred_time", "regular_program_interest"] as const) {
      if (!values[key].trim()) nextErrors[key] = copy.requiredError;
    }
    if (values.contact_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contact_email.trim())) {
      nextErrors.contact_email = copy.invalidEmail;
    }
    if (values.age_groups.length === 0) nextErrors.age_groups = copy.requiredError;
    if (values.preferred_days.length === 0) nextErrors.preferred_days = copy.requiredError;
    if (!values.consent_privacy) nextErrors.consent_privacy = copy.consentError;
    if (values.participant_traits.length > 0 && !values.consent_sensitive) nextErrors.consent_sensitive = copy.sensitiveError;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(`field-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }

    setBusy(true);
    setFormError("");
    try {
      const response = await fetch("/api/senior-trial-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, lang, website: honeypot.current?.value ?? "" }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error ?? "request_failed");
      setInquiryNo(result.inquiry_no);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setFormError(copy.requestError);
    } finally {
      setBusy(false);
    }
  }

  if (inquiryNo) {
    return (
      <section role="status" className="mx-auto max-w-2xl text-center">
        <p className="chapter justify-center"><b>✓</b></p>
        <h1 className="font-title-kr mt-6 text-3xl">{copy.successTitle}</h1>
        <p className="mt-4 leading-relaxed text-brown/75">{copy.successBody}</p>
        <p className="mt-6 text-sm text-brown/65">{copy.inquiryNo}</p>
        <p className="font-title mt-1 text-2xl">{inquiryNo}</p>
        <Link href={`/${lang}/senior-program`} className="btn btn-solid mt-8">{copy.home}</Link>
      </section>
    );
  }

  const fieldLabel = (label: string, required: boolean) => (
    <span className="field-label">{label} <span className="text-xs text-brown/55">· {required ? copy.required : copy.optional}</span></span>
  );
  const simpleChoices = {
    institutionTypes: choices(SENIOR_TRIAL_INSTITUTION_TYPES, labels.institutionTypes),
    participantCounts: choices(SENIOR_TRIAL_PARTICIPANT_COUNTS, labels.participantCounts),
    ageGroups: choices(SENIOR_TRIAL_AGE_GROUPS, labels.ageGroups),
    participantTraits: choices(SENIOR_TRIAL_PARTICIPANT_TRAITS, labels.participantTraits),
    expectations: choices(SENIOR_TRIAL_EXPECTATIONS, labels.expectations),
    weekdays: choices(SENIOR_TRIAL_WEEKDAYS, labels.weekdays),
    timeSlots: choices(SENIOR_TRIAL_TIME_SLOTS, labels.timeSlots),
    interests: choices(SENIOR_TRIAL_INTERESTS, labels.interests),
  };

  return (
    <div className="mx-auto max-w-3xl">
      <p className="chapter"><b>—</b><span>{copy.eyebrow}</span></p>
      <h1 className="font-title-kr mt-6 text-[clamp(2rem,4.5vw,3.25rem)] leading-tight">{copy.title}</h1>
      <p className="mt-5 max-w-2xl whitespace-pre-line leading-[1.8] text-brown/75">{copy.intro}</p>
      <p className="mt-3 text-sm text-brown/65">{copy.practitioner}</p>

      <form onSubmit={submit} noValidate className="mt-10 space-y-8">
        <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

        <section className="grid gap-5 border-y border-[var(--rule-strong)] py-7 sm:grid-cols-2" aria-label={lang === "ko" ? "기관 및 담당자 정보" : "Institution and contact information"}>
          {([
            ["institution_name", copy.fields.institution_name, "text"],
            ["institution_location", copy.fields.institution_location, "text"],
            ["institution_type", copy.fields.institution_type, "select"],
            ["contact_person", copy.fields.contact_person, "text"],
            ["contact", copy.fields.contact, "text"],
            ["contact_email", copy.fields.contact_email, "email"],
            ["expected_participants", copy.fields.expected_participants, "select"],
          ] as const).map(([key, label, type]) => (
            <div key={key}>
              <label htmlFor={`field-${key}`}>{fieldLabel(label, true)}</label>
              {type === "select" ? (
                <select id={`field-${key}`} className="input mt-2" value={values[key] as string} onChange={(event) => setText(key, event.target.value)}>
                  <option value="">{copy.choose}</option>
                  {(key === "institution_type" ? simpleChoices.institutionTypes : simpleChoices.participantCounts).map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  id={`field-${key}`}
                  type={type}
                  className="input mt-2"
                  value={values[key] as string}
                  placeholder={key === "contact_person" ? copy.examples.contact_person : undefined}
                  autoComplete={key === "contact_email" ? "email" : key === "contact" ? "tel" : "off"}
                  onChange={(event) => setText(key, event.target.value)}
                />
              )}
              {errors[key] && <p role="alert" className="error-text mt-2">{errors[key]}</p>}
            </div>
          ))}
        </section>

        <div className="space-y-7">
          <CheckGroup id="age_groups" label={copy.fields.age_groups} required requiredText={copy.required} optionalText={copy.optional} options={simpleChoices.ageGroups} value={values.age_groups} error={errors.age_groups} onChange={(value) => toggle("age_groups", value)} />
          <CheckGroup id="participant_traits" label={copy.fields.participant_traits} required={false} requiredText={copy.required} optionalText={copy.optional} options={simpleChoices.participantTraits} value={values.participant_traits} error={errors.participant_traits} onChange={(value) => toggle("participant_traits", value)} />
          <CheckGroup id="expectations" label={copy.fields.expectations} required={false} requiredText={copy.required} optionalText={copy.optional} options={simpleChoices.expectations} value={values.expectations} error={errors.expectations} onChange={(value) => toggle("expectations", value)} />
          <CheckGroup id="preferred_days" label={copy.fields.preferred_days} required requiredText={copy.required} optionalText={copy.optional} options={simpleChoices.weekdays} value={values.preferred_days} error={errors.preferred_days} onChange={(value) => toggle("preferred_days", value)} />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="field-preferred_time">{fieldLabel(copy.fields.preferred_time, true)}</label>
              <select id="field-preferred_time" className="input mt-2" value={values.preferred_time} onChange={(event) => setText("preferred_time", event.target.value)}>
                <option value="">{copy.choose}</option>
                {simpleChoices.timeSlots.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
              {errors.preferred_time && <p role="alert" className="error-text mt-2">{errors.preferred_time}</p>}
            </div>
            <div>
              <label htmlFor="field-preferred_date">{fieldLabel(copy.fields.preferred_date, false)}</label>
              <input id="field-preferred_date" className="input mt-2" value={values.preferred_date} placeholder={copy.examples.preferred_date} onChange={(event) => setText("preferred_date", event.target.value)} />
            </div>
          </div>
          <div>
            <label htmlFor="field-regular_program_interest">{fieldLabel(copy.fields.regular_program_interest, true)}</label>
            <select id="field-regular_program_interest" className="input mt-2" value={values.regular_program_interest} onChange={(event) => setText("regular_program_interest", event.target.value)}>
              <option value="">{copy.choose}</option>
              {simpleChoices.interests.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
            {errors.regular_program_interest && <p role="alert" className="error-text mt-2">{errors.regular_program_interest}</p>}
          </div>
          <div>
            <label htmlFor="field-inquiry">{fieldLabel(copy.fields.inquiry, false)}</label>
            <textarea id="field-inquiry" className="input mt-2 min-h-28" maxLength={3000} value={values.inquiry} placeholder={copy.examples.inquiry} onChange={(event) => setText("inquiry", event.target.value)} />
          </div>
        </div>

        <section className="space-y-5 border-t border-[var(--rule-strong)] pt-7">
          <div>
            <h2 className="font-title-kr text-xl">{copy.privacyTitle}</h2>
            <dl className="mt-4 space-y-3 border border-[var(--rule)] bg-[#f8f4ee] p-4 text-sm leading-[1.7]">
              <div><dt className="font-semibold">{lang === "ko" ? "개인정보처리자" : "Data controller"}</dt><dd>{privacy.controller}</dd></div>
              {privacy.contactEmail && <div><dt className="font-semibold">{lang === "ko" ? "문의 이메일" : "Contact email"}</dt><dd><a className="link-u" href={`mailto:${privacy.contactEmail}`}>{privacy.contactEmail}</a></dd></div>}
              <div><dt className="font-semibold">{lang === "ko" ? "수집 항목" : "Information collected"}</dt><dd>{privacy.items}</dd></div>
              <div><dt className="font-semibold">{lang === "ko" ? "이용 목적" : "Purpose"}</dt><dd>{privacy.purpose}</dd></div>
              <div><dt className="font-semibold">{lang === "ko" ? "보관 기간" : "Retention"}</dt><dd>{privacy.retention}</dd></div>
              <div><dt className="font-semibold">{lang === "ko" ? "동의 거부 권리 및 불이익" : "Right to refuse"}</dt><dd>{privacy.refusal}</dd></div>
            </dl>
            <label className="choice mt-4">
              <input type="checkbox" checked={values.consent_privacy} onChange={(event) => setConsent("consent_privacy", event.target.checked)} />
              <span>{copy.privacyAgree} <strong className="text-burgundy">*</strong></span>
            </label>
            {errors.consent_privacy && <p role="alert" className="error-text mt-2">{errors.consent_privacy}</p>}
          </div>

          <div>
            <h2 className="font-title-kr text-xl">{copy.sensitiveTitle}</h2>
            <dl className="mt-4 space-y-3 border border-[var(--rule)] bg-[#f8f4ee] p-4 text-sm leading-[1.7]">
              <div><dt className="font-semibold">{lang === "ko" ? "민감정보 항목" : "Sensitive information"}</dt><dd>{simpleChoices.participantTraits.map((option) => option.label).join(", ")}</dd></div>
              <div><dt className="font-semibold">{lang === "ko" ? "이용 목적" : "Purpose"}</dt><dd>{privacy.sensitivePurpose}</dd></div>
              <div><dt className="font-semibold">{lang === "ko" ? "보관 기간" : "Retention"}</dt><dd>{privacy.sensitiveRetention}</dd></div>
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-brown/70">{copy.sensitiveHint}</p>
            <label className="choice mt-3">
              <input type="checkbox" checked={values.consent_sensitive} onChange={(event) => setConsent("consent_sensitive", event.target.checked)} />
              <span>{copy.sensitiveAgree}</span>
            </label>
            {errors.consent_sensitive && <p role="alert" className="error-text mt-2">{errors.consent_sensitive}</p>}
          </div>
        </section>

        {formError && <p role="alert" className="error-text">{formError}</p>}
        <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={busy}>
          {busy ? copy.submitting : copy.submit}
        </button>
      </form>
    </div>
  );
}
