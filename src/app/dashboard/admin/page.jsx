import { redirect } from "next/navigation";
import ClientPage from "@/components/dashboard/admin/AdminOverviewClient";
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

  const [summary] = await Promise.all([
    expressGet("/api/admin/dashboard-summary", { user, cache: "no-store", fallback: null }),
  ]);

  return (
    <ClientPage
      initialData={{ summary }}
      initialUser={user}
      initialSearchParams={resolvedSearchParams}
    />
  );
}
