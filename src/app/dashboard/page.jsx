import { redirect } from "next/navigation";
import { getLiveUserProfile } from "@/lib/serverData";
import { getRoleDashboardPath } from "@/lib/roleRouting";

export const dynamic = "force-dynamic";

export default async function DashboardRootPage() {
  const user = await getLiveUserProfile();
  if (!user) {
    redirect("/login");
  }
  redirect(getRoleDashboardPath(user.role));
}
