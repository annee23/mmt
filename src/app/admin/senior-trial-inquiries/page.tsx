import { SeniorTrialInquiriesView } from "@/components/admin/SeniorTrialInquiriesView";
import { requireAdminPage } from "@/lib/admin";

export const metadata = { title: "시니어 무료 시강" };

export default async function SeniorTrialInquiriesPage() {
  await requireAdminPage();
  return (
    <>
      <h1 className="font-title text-5xl">시니어 무료 시강</h1>
      <p className="mt-3 text-brown/65">무료 체험 수업 신청과 기관 상담 요청을 관리합니다.</p>
      <div className="mt-8">
        <SeniorTrialInquiriesView />
      </div>
    </>
  );
}
