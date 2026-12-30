import { redirect } from "next/navigation";
import ClientPage from "@/components/dashboard/admin/AdministrationClient";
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
  const perms = Array.isArray(user.permissions) ? user.permissions : [];
  if (
    !isAdminOrSuperRole(user.role) &&
    !perms.includes("manage_roles") &&
    !perms.includes("manage_users")
  ) {
    redirect("/dashboard/unauthorized");
  }
  const [users] = await Promise.all([
    expressGet("/api/admin/users", { params: { "search": resolvedSearchParams["search"], "role": resolvedSearchParams["role"], "page": resolvedSearchParams["page"], "limit": resolvedSearchParams["limit"] }, user, cache: "no-store", fallback: null }),
  ]);

  return (
    <ClientPage
      initialData={{ users }}
      initialUser={user}
      initialSearchParams={resolvedSearchParams}
    />
  );
}
