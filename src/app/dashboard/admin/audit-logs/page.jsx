import { redirect } from "next/navigation";
import ClientPage from "@/components/dashboard/admin/SuperAdminAuditLogsClient";
import { expressGet } from "@/lib/expressApi";
import { getLiveUserProfile } from "@/lib/serverData";
import { isSuperAdminRole } from "@/lib/roleRouting";

export const dynamic = "force-dynamic";

export default async function Page() {
  const user = await getLiveUserProfile();
  const isSuperAdmin = isSuperAdminRole(user?.role);

  if (!isSuperAdmin) {
    redirect("/dashboard/unauthorized");
  }

  const initialLogs = await expressGet("/api/superadmin/audit-logs", {
    params: { page: 1, limit: 25 },
    user,
    cache: "no-store",
    fallback: null,
  });

  return <ClientPage initialData={initialLogs} />;
}
