"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api, errorText, fmtDateTime } from "@/components/admin/api";
import { SENIOR_TRIAL_LABELS, SENIOR_TRIAL_STATUSES, SENIOR_TRIAL_STATUS_LABEL_KO, type SeniorTrialStatus } from "@/lib/senior-trial";

type Row = {
  id: string;
  inquiry_no: string;
  created_at: string;
  institution_name: string;
  institution_type: keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["institutionTypes"];
  contact_person: string;
  contact: string;
  contact_email: string;
  expected_participants: keyof (typeof SENIOR_TRIAL_LABELS)["ko"]["participantCounts"];
  status: SeniorTrialStatus;
};

export function SeniorTrialInquiriesView() {
  const router = useRouter();
  const search = useSearchParams();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");
  const page = Math.max(1, Number(search.get("page")) || 1);
  const status = search.get("status") ?? "";
  const size = 30;

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), size: String(size) });
    if (status) params.set("status", status);
    api<{ rows: Row[]; total: number }>(`/api/admin/senior-trial-inquiries?${params}`).then((result) => {
      if (!active) return;
      if (result.ok) {
        setRows(result.data.rows);
        setTotal(result.data.total);
        setError("");
      } else {
        setError(errorText(result.data.error));
      }
    });
    return () => { active = false; };
  }, [page, status]);

  function setFilter(value: string) {
    const params = new URLSearchParams();
    if (value) params.set("status", value);
    router.replace(`/admin/senior-trial-inquiries${params.size ? `?${params}` : ""}`);
  }

  const pages = Math.max(1, Math.ceil(total / size));
  const goToPage = (next: number) => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (next > 1) params.set("page", String(next));
    router.replace(`/admin/senior-trial-inquiries${params.size ? `?${params}` : ""}`);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="trial-status" className="field-label">상태</label>
          <select id="trial-status" className="input min-w-48" value={status} onChange={(event) => setFilter(event.target.value)}>
            <option value="">전체</option>
            {SENIOR_TRIAL_STATUSES.map((item) => <option key={item} value={item}>{SENIOR_TRIAL_STATUS_LABEL_KO[item]}</option>)}
          </select>
        </div>
        <p className="pb-2 text-sm text-brown/65" aria-live="polite">{rows ? `총 ${total}건` : "불러오는 중…"}</p>
      </div>
      {error && <p role="alert" className="error-text mt-4">{error}</p>}

      <div className="mt-4 overflow-x-auto">
        <table className="adm-table">
          <thead>
            <tr><th>접수번호</th><th>접수 시각</th><th>기관명</th><th>기관 유형</th><th>담당자</th><th>예상 인원</th><th>상태</th></tr>
          </thead>
          <tbody>
            {rows?.length === 0 && <tr><td colSpan={7} className="py-8 text-center text-brown/60">접수된 신청이 없습니다.</td></tr>}
            {rows?.map((row) => (
              <tr key={row.id}>
                <td><Link className="link-u font-semibold" href={`/admin/senior-trial-inquiries/${row.id}`}>{row.inquiry_no}</Link></td>
                <td className="whitespace-nowrap">{fmtDateTime(row.created_at)}</td>
                <td>{row.institution_name}</td>
                <td>{SENIOR_TRIAL_LABELS.ko.institutionTypes[row.institution_type]}</td>
                <td>{row.contact_person}</td>
                <td>{SENIOR_TRIAL_LABELS.ko.participantCounts[row.expected_participants]}</td>
                <td><span className="badge text-burgundy">{SENIOR_TRIAL_STATUS_LABEL_KO[row.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav aria-label="페이지" className="mt-6 flex items-center gap-3">
          <button className="btn btn-sm" disabled={page <= 1} onClick={() => goToPage(page - 1)}>이전</button>
          <span className="text-sm">{page} / {pages}</span>
          <button className="btn btn-sm" disabled={page >= pages} onClick={() => goToPage(page + 1)}>다음</button>
        </nav>
      )}
    </div>
  );
}
