import { redirect } from "next/navigation";
import ClientPage from "@/components/dashboard/admin/finance/FinancePendingVouchersClient";
import { expressGet } from "@/lib/expressApi";
import { getLiveUserProfile } from "@/lib/serverData";
import { isAdminOrSuperRole } from "@/lib/roleRouting";

export const dynamic = "force-dynamic";

function hasPendingVouchersAccess(user) {
  if (!user) return false;
  if (isAdminOrSuperRole(user.role)) {
    return true;
  }
  const perms = Array.isArray(user.permissions)
    ? user.permissions.map((p) => String(p).toLowerCase())
    : [];
  return perms.includes("finance_pending_vouchers");
}

export default async function PendingVouchersPage() {
  const user = await getLiveUserProfile();
  if (!hasPendingVouchersAccess(user)) {
    redirect("/dashboard/unauthorized");
  }

  const initialPending = await expressGet("/api/finance/pending-vouchers", {
    user,
    cache: "no-store",
    fallback: null,
  });

  return <ClientPage initialPending={initialPending} initialUser={user} />;
}
