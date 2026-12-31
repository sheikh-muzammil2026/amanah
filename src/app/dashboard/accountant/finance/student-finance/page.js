import { redirect } from "next/navigation";
import StudentFinanceClient from "@/components/dashboard/admin/finance/student-finance/StudentFinanceClient";
import { expressGet } from "@/lib/expressApi";
import { getLiveUserProfile } from "@/lib/serverData";
import { isAdminOrSuperRole, normalizeRole } from "@/lib/roleRouting";

export const dynamic = "force-dynamic";

function hasBaseFinanceAccess(user) {
  if (!user) return false;
  if (isAdminOrSuperRole(user.role)) return true;
  const role = normalizeRole(user.role || "");
  if (role === "accountant") return true;
  const perms = Array.isArray(user.permissions)
    ? user.permissions.map((p) => String(p).toLowerCase())
    : [];
  return (
    perms.includes("manage_finance") ||
    perms.includes("accountant") ||
    perms.includes("accounts") ||
    perms.includes("finance")
  );
}

export default async function StudentFinancePage({ searchParams }) {
  const resolvedSearchParams = (await searchParams) || {};
  const user = await getLiveUserProfile();

  if (!hasBaseFinanceAccess(user)) {
    redirect("/dashboard/unauthorized");
  }

  const initialStudentId = resolvedSearchParams.studentId || "";

  const [profiles, selectedProfile] = await Promise.all([
    expressGet("/api/finance/student-profiles", {
      params: {
        search: resolvedSearchParams.search || undefined,
      },
      user,
      cache: "no-store",
      fallback: null,
    }),
    initialStudentId
      ? expressGet(
          `/api/finance/student-profiles/${encodeURIComponent(initialStudentId)}`,
          {
            user,
            cache: "no-store",
            fallback: null,
          },
        )
      : Promise.resolve(null),
  ]);

  return (
    <StudentFinanceClient
      initialData={{ profiles, selectedProfile }}
      initialSearchParams={resolvedSearchParams}
    />
  );
}
