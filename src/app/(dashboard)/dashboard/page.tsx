import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/authActions";

/* Sends each role to its own overview */
async function DashboardPage() {
  const session = await getCurrentUser();
  if (!session) redirect("/signin?toast=auth");

  redirect(`/dashboard/${session.user.role}`);
}

export default DashboardPage;
