import { redirect } from "next/navigation";
import { getLiveUserProfile } from "@/lib/serverData";
import { normalizeRole } from "@/lib/roleRouting";

export const dynamic = "force-dynamic";

export default async function ParentPortalLayout({ children }) {
  const user = await getLiveUserProfile();
  if (!user) {
    redirect("/login");
  }

  const role = normalizeRole(user.role);
  if (role !== "parent" && role !== "student") {
    redirect("/dashboard/unauthorized");
  }

  return children;
}
