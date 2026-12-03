"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, errorText, fmtDateTime } from "@/components/admin/api";
import {
  SENIOR_TRIAL_LABELS,
  SENIOR_TRIAL_PARTICIPANT_TRAITS,
  SENIOR_TRIAL_STATUSES,
  SENIOR_TRIAL_STATUS_LABEL_KO,
  type SeniorTrialStatus,
} from "@/lib/senior-trial";
type ParticipantTrait = (typeof SENIOR_TRIAL_PARTICIPANT_TRAITS)[number];

type Inquiry = {
  id: string;
  inquiry_no: string;
  created_at: string;
  updated_at: string;
  institution_name: string;
  institution_location: string;
  institution_type: keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["institutionTypes"];
  contact_person: string;
  contact: string;
  contact_email: string;
  expected_participants: keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["participantCounts"];
  age_groups: (keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["ageGroups"])[];
  expectations: (keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["expectations"])[];
  preferred_days: (keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["weekdays"])[];
  preferred_time: keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["timeSlots"];
  preferred_date: string;
  regular_program_interest: keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["interests"];
  inquiry: string;
  status: SeniorTrialStatus;
  internal_memo: string;
  consent_privacy_at: string;
  consent_sensitive: boolean;
  consent_sensitive_at: string | null;
  consent_version: string;
  lang: "ko" | "en";
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-[var(--rule)] py-3 sm:grid-cols-[11rem_1fr] sm:gap-6">
      <dt className="text-sm text-bronze-deep">{label}</dt>
      <dd className="whitespace-pre-line">{children || <span className="text-brown/45">(미입력)</span>}</dd>
    </div>
  );
}

export function SeniorTrialInquiryDetail({
  id, canWrite, canViewSensitive, isOwner,
}: {
  id: string;
  canWrite: boolean;
  canViewSensitive: boolean;
  isOwner: boolean;
}) {
  const [inquiry, setInquiry] = useState<Inquiry | null>(null);
  const [status, setStatus] = useState<SeniorTrialStatus>("new");
  const [memo, setMemo] = useState("");
  const [traits, setTraits] = useState<ParticipantTrait[] | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const result = await api<{ inquiry: Inquiry }>(`/api/admin/senior-trial-inquiries/${id}`);
    if (!result.ok) return setError(errorText(result.data.error));
    setInquiry(result.data.inquiry);
    setStatus(result.data.inquiry.status);
    setMemo(result.data.inquiry.internal_memo ?? "");
  }

  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [id]);

  async function save(patch: Record<string, unknown>, label: string) {
    setBusy(true);
    setMessage("");
    const result = await api(`/api/admin/senior-trial-inquiries/${id}`, { method: "PATCH", json: patch });
    setBusy(false);
    if (!result.ok) return setMessage(errorText(result.data.error));
    setMessage(`${label} 저장되었습니다.`);
    await load();
  }

  async function revealSensitive() {
    const result = await api<{ details: { participant_traits: ParticipantTrait[] } | null }>(`/api/admin/senior-trial-inquiries/${id}/sensitive`);
    if (!result.ok) return setMessage(errorText(result.data.error));
    setTraits(result.data.details?.participant_traits ?? []);
  }

  async function deleteSensitive() {
    if (!confirm("참여 어르신 특성 정보를 영구 삭제합니다. 동의 기록은 유지됩니다.")) return;
    const result = await api(`/api/admin/senior-trial-inquiries/${id}/sensitive`, { method: "DELETE" });
    if (!result.ok) return setMessage(errorText(result.data.error));
    setTraits([]);
    setMessage("참여 어르신 특성 정보를 삭제했습니다.");
  }

  if (error) return <p role="alert" className="error-text">{error}</p>;
  if (!inquiry) return <p className="text-brown/60">불러오는 중…</p>;

  return (
    <div className="grid gap-12 xl:grid-cols-[1fr_22rem]">
      <section aria-label="시니어 무료 시강 신청 내용">
        <Link href="/admin/senior-trial-inquiries" className="link-u text-sm">← 목록</Link>
        <h1 className="font-title mt-3 text-4xl">{inquiry.inquiry_no}</h1>
        <p className="mt-1 text-brown/65">{fmtDateTime(inquiry.created_at)} 접수</p>

        <dl className="mt-6 border-t border-[var(--rule-strong)]">
          <Row label="기관명">{inquiry.institution_name}</Row>
          <Row label="기관 위치">{inquiry.institution_location}</Row>
          <Row label="기관 유형">{SENIOR_TRIAL_LABELS.ko.institutionTypes[inquiry.institution_type]}</Row>
          <Row label="담당자 성함과 직책">{inquiry.contact_person}</Row>
          <Row label="연락처">{inquiry.contact}</Row>
          <Row label="이메일">{inquiry.contact_email}</Row>
          <Row label="참여 예상 인원">{SENIOR_TRIAL_LABELS.ko.participantCounts[inquiry.expected_participants]}</Row>
          <Row label="주요 연령대">{inquiry.age_groups.map((item) => SENIOR_TRIAL_LABELS.ko.ageGroups[item]).join(", ")}</Row>
          <Row label="체험 수업 기대사항">{inquiry.expectations.map((item) => SENIOR_TRIAL_LABELS.ko.expectations[item]).join(", ")}</Row>
          <Row label="희망 요일">{inquiry.preferred_days.map((item) => SENIOR_TRIAL_LABELS.ko.weekdays[item]).join(", ")}</Row>
          <Row label="희망시간대">{SENIOR_TRIAL_LABELS.ko.timeSlots[inquiry.preferred_time]}</Row>
          <Row label="희망 날짜·요일">{inquiry.preferred_date}</Row>
          <Row label="정규 프로그램 관심">{SENIOR_TRIAL_LABELS.ko.interests[inquiry.regular_program_interest]}</Row>
          <Row label="문의사항">{inquiry.inquiry}</Row>
          <Row label="참여 어르신 특성">
            {!inquiry.consent_sensitive ? (
              <span className="text-brown/45">(동의 및 입력 없음)</span>
            ) : !canViewSensitive ? (
              <span className="text-brown/65">별도 동의함 · 민감정보 열람 권한 필요</span>
            ) : traits === null ? (
              <button type="button" className="btn btn-sm" onClick={revealSensitive}>민감정보 열람 (감사 로그 기록)</button>
            ) : (
              <div className="border border-burgundy/50 bg-paper p-3">
                {traits.length ? traits.map((item) => SENIOR_TRIAL_LABELS.ko.participantTraits[item]).join(", ") : "(입력 없음 또는 삭제됨)"}
                {isOwner && traits.length > 0 && <button type="button" className="btn btn-sm mt-3 block" onClick={deleteSensitive}>민감정보 영구 삭제</button>}
              </div>
            )}
          </Row>
          <Row label="동의 내역">
            개인정보 수집·이용 동의 {fmtDateTime(inquiry.consent_privacy_at)} · {inquiry.consent_version || "-"}
            {inquiry.consent_sensitive && inquiry.consent_sensitive_at ? ` · 참여 어르신 특성 별도 동의 ${fmtDateTime(inquiry.consent_sensitive_at)}` : ""}
          </Row>
        </dl>
      </section>

      <aside className="space-y-6" aria-label="신청 관리">
        <div className="border border-[var(--rule)] bg-paper p-5">
          <h2 className="font-title text-2xl">상담 상태</h2>
          <p className="mt-2"><span className="badge text-burgundy">{SENIOR_TRIAL_STATUS_LABEL_KO[inquiry.status]}</span></p>
          <label htmlFor="inquiry-status" className="field-label mt-4">상태 변경</label>
          <select id="inquiry-status" className="input" value={status} onChange={(event) => setStatus(event.target.value as SeniorTrialStatus)} disabled={!canWrite}>
            {SENIOR_TRIAL_STATUSES.map((item) => <option key={item} value={item}>{SENIOR_TRIAL_STATUS_LABEL_KO[item]}</option>)}
          </select>
          <button type="button" className="btn btn-sm btn-solid mt-3" disabled={!canWrite || busy || status === inquiry.status} onClick={() => save({ status }, "상태가")}>상태 저장</button>

          <label htmlFor="inquiry-memo" className="field-label mt-8">내부 메모</label>
          <textarea id="inquiry-memo" className="input" maxLength={5000} value={memo} onChange={(event) => setMemo(event.target.value)} disabled={!canWrite} />
          <button type="button" className="btn btn-sm mt-3" disabled={!canWrite || busy || memo === inquiry.internal_memo} onClick={() => save({ internal_memo: memo }, "메모가")}>메모 저장</button>
          {message && <p role="status" className="mt-4 text-sm text-brown">{message}</p>}
          {!canWrite && <p className="mt-4 text-sm text-brown/60">조회 전용 계정은 수정할 수 없습니다.</p>}
        </div>
      </aside>
    </div>
  );
}
