import type { PrivacySettings } from "@/lib/application";

export const SENIOR_TRIAL_INSTITUTION_TYPES = [
  "nursing_home",
  "day_care",
  "nursing_hospital",
  "senior_welfare_center",
  "other",
] as const;

export const SENIOR_TRIAL_PARTICIPANT_COUNTS = ["5_or_less", "6_to_10", "11_to_15", "16_to_20_plus"] as const;
export const SENIOR_TRIAL_AGE_GROUPS = ["70s", "80s", "90s"] as const;
export const SENIOR_TRIAL_PARTICIPANT_TRAITS = ["wheelchair", "hearing", "cognitive", "communication"] as const;
export const SENIOR_TRIAL_EXPECTATIONS = ["memory", "emotional_stability", "physical_activity", "social_connection"] as const;
export const SENIOR_TRIAL_WEEKDAYS = ["mon", "tue", "wed", "thu", "fri"] as const;
export const SENIOR_TRIAL_TIME_SLOTS = ["morning", "noon", "afternoon", "flexible"] as const;
export const SENIOR_TRIAL_INTERESTS = ["yes", "decide_after_trial"] as const;
export const SENIOR_TRIAL_STATUSES = ["new", "reviewing", "completed", "cancelled"] as const;
export type SeniorTrialStatus = (typeof SENIOR_TRIAL_STATUSES)[number];

export const SENIOR_TRIAL_STATUS_LABEL_KO: Record<SeniorTrialStatus, string> = {
  new: "신규 접수",
  reviewing: "상담 중",
  completed: "상담 완료",
  cancelled: "취소",
};

export const SENIOR_TRIAL_LABELS = {
  ko: {
    institutionTypes: {
      nursing_home: "요양원",
      day_care: "주야간보호센터",
      nursing_hospital: "요양병원",
      senior_welfare_center: "노인복지관",
      other: "기타",
    },
    participantCounts: {
      "5_or_less": "5명 이하",
      "6_to_10": "6~10명",
      "11_to_15": "11~15명",
      "16_to_20_plus": "16~20명 (그 이상)",
    },
    ageGroups: { "70s": "70대", "80s": "80대", "90s": "90대" },
    participantTraits: {
      wheelchair: "휠체어 사용 어르신이 있음 (편마비 포함)",
      hearing: "청력이 어려운 어르신이 많음",
      cognitive: "인지 저하(치매) 어르신이 많음",
      communication: "대화와 노래가 가능한 어르신이 많음",
    },
    expectations: {
      memory: "회상·기억 자극",
      emotional_stability: "정서 안정",
      physical_activity: "신체 활동",
      social_connection: "어르신 간 교류",
    },
    weekdays: { mon: "월", tue: "화", wed: "수", thu: "목", fri: "금" },
    timeSlots: {
      morning: "오전 10~12시",
      noon: "오후 12~2시",
      afternoon: "오후 2~4시",
      flexible: "협의가능",
    },
    interests: { yes: "예", decide_after_trial: "무료 체험 수업 후 결정" },
  },
  en: {
    institutionTypes: {
      nursing_home: "Nursing home",
      day_care: "Day care center",
      nursing_hospital: "Nursing hospital",
      senior_welfare_center: "Senior welfare center",
      other: "Other",
    },
    participantCounts: {
      "5_or_less": "5 or fewer",
      "6_to_10": "6–10",
      "11_to_15": "11–15",
      "16_to_20_plus": "16–20 (or more)",
    },
    ageGroups: { "70s": "70s", "80s": "80s", "90s": "90s" },
    participantTraits: {
      wheelchair: "Some participants use wheelchairs (including hemiplegia)",
      hearing: "Many participants have hearing difficulties",
      cognitive: "Many participants have cognitive decline (dementia)",
      communication: "Many participants can talk and sing",
    },
    expectations: {
      memory: "Memory and reminiscence",
      emotional_stability: "Emotional stability",
      physical_activity: "Physical activity",
      social_connection: "Connection between participants",
    },
    weekdays: { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri" },
    timeSlots: {
      morning: "10 am–12 pm",
      noon: "12–2 pm",
      afternoon: "2–4 pm",
      flexible: "Flexible",
    },
    interests: { yes: "Yes", decide_after_trial: "Decide after the free trial" },
  },
} as const;

export function seniorTrialPrivacy(contactEmail: string): PrivacySettings {
  return {
    reviewed: true,
    controller: "진사랑 (Jin Sarang)",
    contact_email: contactEmail,
    purpose_ko: "무료 체험 수업 일정 안내와 상담",
    purpose_en: "Arranging and advising on the free trial session",
    items_ko:
      "기관명, 기관 위치, 기관 유형, 담당자 성함과 직책, 연락처, 이메일, 참여 예상 인원, 주요 연령대, 체험 수업 기대사항, 희망 요일·시간·날짜, 정규 프로그램 관심 여부, 문의사항",
    items_en:
      "Institution name, location and type; contact person's name and title, contact details and email; expected participant count and age groups; trial expectations and preferred dates/times; interest in the regular program; and inquiry",
    retention_ko: "상담 종료 후 1년",
    retention_en: "One year after the consultation ends",
    sensitive_purpose_ko: "무료 체험 수업 준비를 위한 참여 어르신 특성 확인 (별도 선택 동의)",
    sensitive_purpose_en: "Understanding participant needs to prepare the free trial session (separate optional consent)",
    sensitive_retention_ko: "상담 종료 후 1년",
    sensitive_retention_en: "One year after the consultation ends",
    refusal_ko: "동의를 거부할 수 있으나, 이 경우 신청이 어렵습니다. 참여 어르신 특성 제공은 선택 사항이며, 동의하지 않으면 해당 항목을 선택하지 않아도 신청할 수 있습니다.",
    refusal_en:
      "You may refuse consent, but then you cannot submit the inquiry. Sharing participant characteristics is optional; you can submit without selecting those details.",
  };
}
