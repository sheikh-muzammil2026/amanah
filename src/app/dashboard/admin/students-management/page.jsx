import ClientPage from "@/components/dashboard/admin/students/AdminStudentsManagementClient";
import { expressGet, getServerAuthUser } from "@/lib/expressApi";

export const dynamic = "force-dynamic";
export default async function Page({ searchParams }) {
  const resolvedSearchParams = (await searchParams) || {};
  const user = await getServerAuthUser();
  const [students] = await Promise.all([
    expressGet("/api/students", {
      params: {
        status: "Approved",
        activity: "active",
        limit: resolvedSearchParams["limit"] || 20,
        page: resolvedSearchParams["page"],
        department: resolvedSearchParams["department"],
        yearLevel: resolvedSearchParams["yearLevel"],
        batch: resolvedSearchParams["batch"],
        studentStatus: resolvedSearchParams["studentStatus"],
        gender: resolvedSearchParams["gender"],
        search: resolvedSearchParams["search"],
        sessionYear: resolvedSearchParams["sessionYear"],
      },
      user,
      cache: "no-store",
      fallback: null,
    }),
  ]);

  return (
    <ClientPage
      initialData={{ students }}
      initialUser={user}
      initialSearchParams={resolvedSearchParams}
    />
  );
}
