import { SeniorTrialInquiryDetail } from "@/components/admin/SeniorTrialInquiryDetail";
import { requireAdminPage } from "@/lib/admin";

export const metadata = { title: "시니어 무료 시강 신청 상세" };

export default async function SeniorTrialInquiryPage({ params }: PageProps<"/admin/senior-trial-inquiries/[id]">) {
  const admin = await requireAdminPage();
  const { id } = await params;
  return (
    <SeniorTrialInquiryDetail
      id={id}
      canWrite={admin.profile.role !== "viewer"}
      canViewSensitive={admin.profile.can_view_sensitive}
      isOwner={admin.profile.role === "owner"}
    />
  );
}
