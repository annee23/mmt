import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Chapter } from "@/components/ui";
import { isLang } from "@/lib/i18n";

const trialFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdZvP1wAcsUpepbh6YM8TwKAg7EJYADfC56zElMICOBcV9XeA/viewform";
const activityPhotoSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/senior/therapy-session.jpg`;

const copy = {
  ko: {
    eyebrow: "SENIOR MUSIC THERAPY",
    title: "매주 한 번, 1년의 음악치료\n그 뒤에 남는 것",
    intro:
      "데이케어센터와 요양시설의 시니어를 위한 음악치료. 한 회기의 반응을 세심하게 관찰하고 기록해, 다음 만남의 방향으로 이어갑니다.",
    inquiry: "무료 시강 신청",
    general: "일반 프로그램 보기",
    featuresTitle: "전문성 · 체계성 · 개별성",
    features: [
      "전문 메디컬 음악치료사의 진행",
      "체계적으로 설계된 음악치료 프로그램",
      "어르신 개개인의 정서적·인지적·신체적 건강 증진",
    ],
    whyEyebrow: "WHY DOCUMENTATION",
    whyTitle: "기록은 한 회기를 다음 회기로 잇습니다",
    whyIntro: "기록은 평가표가 아니라, 한 사람의 반응을 더 잘 이해하고 함께 돌보기 위한 단서입니다.",
    reasons: [
      ["다음 회기의 방향", "이전 반응을 살펴 노래와 활동, 진행 방식을 조정합니다."],
      ["변화의 근거", "한 번의 인상에 기대지 않고, 여러 회기에 걸친 관찰을 이어 봅니다."],
      ["함께 나누는 관찰", "필요한 범위에서 치료팀과 보호자에게 이해하기 쉬운 정보를 전합니다."],
      ["책임 있는 기록", "날짜와 관찰 내용을 명확히 남기고, 기록은 안전하게 보호합니다."],
    ],
    focusEyebrow: "A SESSION, OBSERVED",
    focusTitle: "무엇을 듣고, 무엇을 기록할까요?",
    focusIntro: "참여자의 속도와 상황에 맞춰 살피며, 추측보다 관찰 가능한 반응을 기록합니다.",
    observations: [
      ["자세", "앉은 자세와 몸의 위치"],
      ["움직임", "손과 팔의 움직임, 악기를 다루는 방식"],
      ["감각", "소리와 리듬에 보이는 반응"],
      ["호흡", "호흡의 흐름과 노래에 참여하는 모습"],
      ["표현", "표정, 시선, 감정 표현과 상호작용"],
      ["다음 계획", "관찰한 내용을 바탕으로 준비할 활동"],
    ],
    exampleNote: "기록 예시는 설명을 위한 일반 예시입니다. 실제 사례 정보는 동의와 개인정보 보호 원칙에 따라 다룹니다.",
    processEyebrow: "FROM WORDS TO BREATH",
    processTitle: "음악으로 이어지는 작은 변화",
    processSteps: ["단어에서 문장으로", "감정을 표현하고", "기억을 불러오고", "호흡이 길어져요."],
    activityPhotoAlt: "요양기관에서 음악치료 활동을 진행하는 모습",
    privacyTitle: "기록과 영상은 신중하게 다룹니다",
    privacyBody:
      "영상은 사전 동의가 있는 경우에만 치료 목적의 내부 검토에 사용합니다. 사례를 공유할 때는 개인을 알아볼 수 있는 정보를 보호하고, 필요한 내용만 적절한 범위에서 나눕니다.",
    faqEyebrow: "FOR CARE SETTINGS",
    faqTitle: "무료 시강 안내",
    faqs: [
      ["어떤 기관에서 문의할 수 있나요?", "데이케어센터와 요양시설 등 시니어 케어 기관에서 문의하실 수 있습니다."],
      ["회기 일정과 구성은 어떻게 정하나요?", "기관의 환경과 참여자 특성, 운영 일정을 먼저 듣고 함께 조율합니다."],
      ["기록이나 영상을 보호자와 공유하나요?", "공유 범위와 방식은 사전 동의와 개인정보 보호 원칙을 우선해 협의합니다."],
    ],
    ctaTitle: "기관 환경에 맞는 음악치료를 함께 이야기해요",
    ctaBody: "참여 인원과 공간, 희망하는 운영 방식 등을 알려주시면 가능한 구성을 함께 살펴보겠습니다.",
    footerNote: "페이지의 기록 예시는 설명용이며, 특정 개인의 치료 결과를 보장하지 않습니다.",
  },
  en: {
    eyebrow: "SENIOR MUSIC THERAPY",
    title: "Once a week, a year of music therapy—\nwhat remains afterward",
    intro:
      "Music therapy for older adults in day-care centres and care homes. We observe and document each session, carrying what we learn into the next meeting.",
    inquiry: "Apply for a free trial",
    general: "Explore general programs",
    featuresTitle: "Expertise · Structure · Individuality",
    features: [
      "Led by a medical music therapist",
      "A systematically designed music therapy program",
      "Supporting each older adult's emotional, cognitive, and physical well-being",
    ],
    whyEyebrow: "WHY DOCUMENTATION",
    whyTitle: "Notes connect one session to the next",
    whyIntro: "Documentation is not a scorecard. It is a way to understand each person's responses and support care together.",
    reasons: [
      ["Plan the next session", "Use previous responses to adapt the music, activities, and approach."],
      ["Ground observations", "Look across sessions rather than relying on a single impression."],
      ["Share observations", "Communicate useful, clear information with the care team and family when appropriate."],
      ["Keep accountable records", "Date observations clearly and handle all records with care."],
    ],
    focusEyebrow: "A SESSION, OBSERVED",
    focusTitle: "What do we notice and record?",
    focusIntro: "We follow each person's pace and focus on observable responses rather than assumptions.",
    observations: [
      ["Posture", "Seated position and body posture"],
      ["Movement", "Hand and arm movements, and ways of using instruments"],
      ["Sensory response", "Responses to sound and rhythm"],
      ["Breath", "Breathing patterns and participation in song"],
      ["Expression", "Facial expression, gaze, emotion, and interaction"],
      ["Next steps", "Activities to prepare based on observations"],
    ],
    exampleNote: "Examples are illustrative only. Information from actual sessions is handled with consent and privacy safeguards.",
    processEyebrow: "FROM WORDS TO BREATH",
    processTitle: "Small changes that unfold through music",
    processSteps: ["From words to sentences", "Expressing emotions", "Bringing memories back", "Breathing grows longer"],
    activityPhotoAlt: "A music therapist leading a session at a care facility",
    privacyTitle: "Records and video are handled with care",
    privacyBody:
      "Video is used for internal therapeutic review only when prior consent is in place. When sharing a case, identifying details are protected and only appropriate information is shared.",
    faqEyebrow: "FOR CARE SETTINGS",
    faqTitle: "Program information",
    faqs: [
      ["Which care settings can enquire?", "Day-care centres, care homes, and other settings serving older adults are welcome to enquire."],
      ["How are dates and sessions arranged?", "We first discuss the setting, participants, and schedule, then plan together."],
      ["Are notes or video shared with families?", "Any sharing is discussed in advance and follows consent and privacy safeguards."],
    ],
    ctaTitle: "Let's discuss music therapy for your care setting",
    ctaBody: "Tell us about your participants, space, and preferred schedule, and we can explore a suitable format together.",
    footerNote: "Examples on this page are illustrative and do not guarantee a particular therapeutic outcome.",
  },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/senior-program">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const page = copy[lang];
  return {
    title: lang === "ko" ? "시니어 음악치료" : "Senior Music Therapy",
    description: page.intro,
    alternates: { canonical: `/${lang}/senior-program`, languages: { ko: "/ko/senior-program", en: "/en/senior-program" } },
  };
}

export default async function SeniorProgramPage({ params }: PageProps<"/[lang]/senior-program">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const page = copy[lang];
  const titleFont = lang === "ko" ? "font-title-kr" : "font-title";
  const staticPreview = process.env.NEXT_PUBLIC_STATIC_SITE === "1";
  const trialHref = staticPreview ? trialFormUrl : `/${lang}/senior-apply`;

  return (
    <div className="pb-24">
      <header className="wrap page-heading pb-16 pt-14 md:pb-24 md:pt-24">
        <Chapter no="—" label={page.eyebrow} />
        <h1 className={`${titleFont} mt-6 max-w-4xl whitespace-pre-line text-[clamp(2rem,5vw,4.25rem)] leading-[1.2]`}>
          {page.title}
        </h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-brown/75">{page.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-solid" href={trialHref} {...(staticPreview ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{page.inquiry}</a>
          <Link className="btn" href={`/${lang}/program`}>{page.general}</Link>
        </div>
        <div className="mt-16 border-y border-[var(--rule)] py-5">
          <h2 className={`${titleFont} text-xl text-burgundy`}>{page.featuresTitle}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-5">
            {page.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm leading-[1.7] text-brown/80">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section aria-labelledby="documentation-title" className="wrap border-t border-[var(--rule-strong)] py-16 md:py-24">
        <Chapter no="01" label={page.whyEyebrow} />
        <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-4">
            <h2 id="documentation-title" className={`${titleFont} text-3xl leading-[1.3]`}>{page.whyTitle}</h2>
            <p className="mt-5 max-w-sm leading-[1.7] text-brown/75">{page.whyIntro}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:col-span-8">
            {page.reasons.map(([title, body], index) => (
              <article key={title} className="border-t border-[var(--rule)] pt-4">
                <span className="font-title text-sm text-bronze-deep">0{index + 1}</span>
                <h3 className={`${titleFont} mt-3 text-xl`}>{title}</h3>
                <p className="mt-3 leading-[1.7] text-brown/75">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="observation-title" className="bg-[#f8f4ee] py-16 md:py-24">
        <div className="wrap">
          <Chapter no="02" label={page.focusEyebrow} />
          <h2 id="observation-title" className={`${titleFont} mt-8 max-w-2xl text-3xl leading-[1.3]`}>{page.focusTitle}</h2>
          <p className="mt-4 max-w-2xl leading-[1.7] text-brown/75">{page.focusIntro}</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {page.observations.map(([label, detail], index) => (
              <article key={label} className="border border-[var(--rule)] bg-white p-5 md:p-6">
                <span className="font-title text-sm text-burgundy">0{index + 1}</span>
                <h3 className={`${titleFont} mt-3 text-lg`}>{label}</h3>
                <p className="mt-2 leading-[1.6] text-brown/75">{detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-[1.6] text-brown/60">{page.exampleNote}</p>
        </div>
      </section>

      <section aria-labelledby="process-title" className="wrap py-16 md:py-24">
        <Chapter no="03" label={page.processEyebrow} />
        <h2 id="process-title" className={`${titleFont} mt-8 max-w-2xl text-3xl leading-[1.3]`}>{page.processTitle}</h2>
        <ol
          aria-labelledby="process-title"
          tabIndex={0}
          className="mt-10 flex items-center gap-3 overflow-x-auto border-y border-[var(--rule-strong)] py-6 md:justify-between md:overflow-visible"
        >
          {page.processSteps.map((step, index) => (
            <li key={step} className="flex shrink-0 items-center gap-3">
              <span className={`${titleFont} whitespace-nowrap text-base text-brown md:text-center md:text-lg`}>{step}</span>
              {index < page.processSteps.length - 1 && <span aria-hidden className="text-xl text-burgundy">→</span>}
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#f8f4ee] py-10 md:py-16">
        <figure className="wrap overflow-hidden border border-[var(--rule)]">
          <Image
            src={activityPhotoSrc}
            alt={page.activityPhotoAlt}
            width={1122}
            height={768}
            unoptimized
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="block h-auto w-full"
          />
        </figure>
      </section>

      <section aria-labelledby="privacy-title" className="wrap border-b border-[var(--rule)] py-12 md:py-16">
        <div className="grid gap-4 md:grid-cols-12 md:gap-14">
          <h2 id="privacy-title" className={`${titleFont} text-2xl md:col-span-4`}>{page.privacyTitle}</h2>
          <p className="max-w-3xl leading-[1.8] text-brown/75 md:col-span-8">{page.privacyBody}</p>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="wrap py-16 md:py-24">
        <Chapter no="04" label={page.faqEyebrow} />
        <h2 id="faq-title" className={`${titleFont} mt-8 text-3xl`}>{page.faqTitle}</h2>
        <dl className="mt-8 max-w-4xl divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {page.faqs.map(([question, answer]) => (
            <div key={question} className="py-5">
              <dt className={`${titleFont} text-lg`}>{question}</dt>
              <dd className="mt-2 leading-[1.7] text-brown/75">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap">
        <div className="border border-[var(--rule)] bg-[#f8f4ee] px-6 py-10 text-center md:px-12 md:py-14">
          <h2 className={`${titleFont} text-2xl md:text-3xl`}>{page.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-[1.7] text-brown/75">{page.ctaBody}</p>
          <a className="btn btn-solid mt-7" href={trialHref} {...(staticPreview ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{page.inquiry}</a>
          <p className="mt-5 text-xs leading-[1.6] text-brown/60">{page.footerNote}</p>
        </div>
      </section>
    </div>
  );
}
