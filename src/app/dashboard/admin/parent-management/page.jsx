import { redirect } from "next/navigation";
import ClientPage from "@/components/dashboard/admin/AdminParentManagementClient";
import { expressGet } from "@/lib/expressApi";
import { getLiveUserProfile } from "@/lib/serverData";
import { isAdminOrSuperRole } from "@/lib/roleRouting";

export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) {
  const resolvedSearchParams = (await searchParams) || {};
  const user = await getLiveUserProfile();
  if (!user) {
    redirect("/login");
  }
  if (!isAdminOrSuperRole(user.role)) {
    redirect("/dashboard/unauthorized");
  }
  const [feedbacks] = await Promise.all([
    expressGet("/api/parent-feedback", { params: { "className": resolvedSearchParams["className"], "subject": resolvedSearchParams["subject"], "academicYear": resolvedSearchParams["academicYear"], "search": resolvedSearchParams["search"] }, user, cache: "no-store", fallback: null }),
  ]);

  return (
    <ClientPage
      initialData={{ feedbacks }}
      initialUser={user}
      initialSearchParams={resolvedSearchParams}
    />
  );
}
