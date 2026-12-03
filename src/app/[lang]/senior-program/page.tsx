import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Chapter } from "@/components/ui";
import { getContent } from "@/lib/content";
import { isLang } from "@/lib/i18n";

const copy = {
  ko: {
    eyebrow: "SENIOR MUSIC THERAPY",
    title: "매주 한 번, 33번의 음악치료\n그 뒤에 남는 것",
    intro:
      "데이케어센터와 요양시설의 시니어를 위한 음악치료. 한 회기의 반응을 세심하게 관찰하고 기록해, 다음 만남의 방향으로 이어갑니다.",
    inquiry: "기관 프로그램 문의",
    general: "일반 프로그램 보기",
    rhythm: "매주 이어지는 세션",
    observation: "관찰 가능한 반응",
    continuity: "다음 회기로 이어지는 기록",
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
    processEyebrow: "FROM SESSION TO SESSION",
    processTitle: "한 회기의 기록이 다음 만남을 준비합니다",
    steps: [
      ["관찰하기", "음악 안에서 나타나는 말과 움직임, 호흡, 표정을 살핍니다."],
      ["기록하기", "‘좋아 보였다’는 해석보다 구체적으로 관찰한 반응을 남깁니다."],
      ["돌아보기", "필요한 경우 동의를 바탕으로 영상을 내부 검토에 활용합니다."],
      ["계획하기", "기록을 다음 회기의 음악과 활동을 준비하는 데 참고합니다."],
    ],
    storyEyebrow: "A CONTINUOUS STORY",
    storyTitle: "33회기의 기록이 모이면",
    storyBody:
      "한 사례에서 매주 쌓인 33회의 기록은 한 순간의 반응을 지나치지 않고, 시간의 흐름 속에서 다시 살펴볼 수 있게 합니다. 변화의 모습과 속도는 사람마다 다르기에, 기록은 결과를 약속하기보다 다음 만남을 더 세심하게 준비하는 데 쓰입니다.",
    timeline: ["말과 소리", "리듬과 표현", "기억과 관계", "각자의 속도"],
    privacyTitle: "기록과 영상은 신중하게 다룹니다",
    privacyBody:
      "영상은 사전 동의가 있는 경우에만 치료 목적의 내부 검토에 사용합니다. 사례를 공유할 때는 개인을 알아볼 수 있는 정보를 보호하고, 필요한 내용만 적절한 범위에서 나눕니다.",
    faqEyebrow: "FOR CARE SETTINGS",
    faqTitle: "기관 프로그램 안내",
    faqs: [
      ["어떤 기관에서 문의할 수 있나요?", "데이케어센터와 요양시설 등 시니어 케어 기관에서 문의하실 수 있습니다."],
      ["회기 일정과 구성은 어떻게 정하나요?", "기관의 환경과 참여자 특성, 운영 일정을 먼저 듣고 함께 조율합니다."],
      ["기록이나 영상을 보호자와 공유하나요?", "공유 범위와 방식은 사전 동의와 개인정보 보호 원칙을 우선해 협의합니다."],
    ],
    ctaTitle: "기관 환경에 맞는 음악치료를 함께 이야기해요",
    ctaBody: "참여 인원과 공간, 희망하는 운영 방식 등을 알려주시면 가능한 구성을 함께 살펴보겠습니다.",
    emailSubject: "시니어 음악치료 프로그램 문의",
    footerNote: "페이지의 기록 예시는 설명용이며, 특정 개인의 치료 결과를 보장하지 않습니다.",
  },
  en: {
    eyebrow: "SENIOR MUSIC THERAPY",
    title: "Once a week, 33 sessions—\nwhat remains afterward",
    intro:
      "Music therapy for older adults in day-care centres and care homes. We observe and document each session, carrying what we learn into the next meeting.",
    inquiry: "Enquire about a program",
    general: "Explore general programs",
    rhythm: "Sessions that continue",
    observation: "Observable responses",
    continuity: "Notes that inform what comes next",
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
    processEyebrow: "FROM SESSION TO SESSION",
    processTitle: "Each note helps prepare for the next meeting",
    steps: [
      ["Observe", "Notice words, movement, breath, and expression during music."],
      ["Document", "Record specific observations instead of broad judgments."],
      ["Review", "When appropriate, review video internally and only with consent."],
      ["Plan", "Use the notes to prepare music and activities for the next session."],
    ],
    storyEyebrow: "A CONTINUOUS STORY",
    storyTitle: "When 33 sessions of notes come together",
    storyBody:
      "In one case, weekly notes across 33 sessions made it possible to revisit small responses over time. Each person's pace and experience is different; documentation does not promise an outcome, but helps us prepare more thoughtfully for the next meeting.",
    timeline: ["Words and sounds", "Rhythm and expression", "Memory and connection", "At an individual pace"],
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
    emailSubject: "Senior music therapy program enquiry",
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
  const content = await getContent(lang);
  const titleFont = lang === "ko" ? "font-title-kr" : "font-title";
  const emailHref = `mailto:${content.contact.email}?subject=${encodeURIComponent(page.emailSubject)}`;

  return (
    <div className="pb-24">
      <header className="wrap page-heading pb-16 pt-14 md:pb-24 md:pt-24">
        <Chapter no="—" label={page.eyebrow} />
        <h1 className={`${titleFont} mt-6 max-w-4xl whitespace-pre-line text-[clamp(2rem,5vw,4.25rem)] leading-[1.2]`}>
          {page.title}
        </h1>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-brown/75">{page.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-solid" href={emailHref}>{page.inquiry}</a>
          <Link className="btn" href={`/${lang}/program`}>{page.general}</Link>
        </div>
        <div className="mt-16 grid gap-px border-y border-[var(--rule)] bg-[var(--rule)] sm:grid-cols-3">
          {[page.rhythm, page.observation, page.continuity].map((item, index) => (
            <p key={item} className="bg-ivory px-5 py-5">
              <span className="font-title block text-xl text-burgundy">0{index + 1}</span>
              <span className="mt-2 block text-sm">{item}</span>
            </p>
          ))}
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
        <ol className="mt-10 grid gap-8 border-t border-[var(--rule-strong)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {page.steps.map(([title, body], index) => (
            <li key={title}>
              <span className="font-title text-3xl text-burgundy">0{index + 1}</span>
              <h3 className={`${titleFont} mt-4 text-xl`}>{title}</h3>
              <p className="mt-3 leading-[1.7] text-brown/75">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="story-title" className="bg-brown py-16 text-paper md:py-24">
        <div className="wrap">
          <Chapter no="04" label={page.storyEyebrow} />
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-14">
            <h2 id="story-title" className={`${titleFont} text-3xl leading-[1.3] text-paper md:col-span-4`}>{page.storyTitle}</h2>
            <div className="md:col-span-8">
              <p className="max-w-3xl leading-[1.8] text-paper/80">{page.storyBody}</p>
              <ol className="mt-10 grid grid-cols-2 gap-4 border-t border-paper/20 pt-6 sm:grid-cols-4">
                {page.timeline.map((item, index) => (
                  <li key={item} className="font-title text-lg text-[#efb8dc]">
                    <span className="mb-3 block h-2 w-2 rounded-full bg-[#efb8dc]" aria-hidden />
                    <span className="text-sm leading-[1.5]">{item}</span>
                    {index < page.timeline.length - 1 && <span className="sr-only"> → </span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="privacy-title" className="wrap border-b border-[var(--rule)] py-12 md:py-16">
        <div className="grid gap-4 md:grid-cols-12 md:gap-14">
          <h2 id="privacy-title" className={`${titleFont} text-2xl md:col-span-4`}>{page.privacyTitle}</h2>
          <p className="max-w-3xl leading-[1.8] text-brown/75 md:col-span-8">{page.privacyBody}</p>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="wrap py-16 md:py-24">
        <Chapter no="05" label={page.faqEyebrow} />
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
          <a className="btn btn-solid mt-7" href={emailHref}>{page.inquiry}</a>
          <p className="mt-5 text-xs leading-[1.6] text-brown/60">{page.footerNote}</p>
        </div>
      </section>
    </div>
  );
}
