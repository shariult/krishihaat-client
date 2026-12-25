import { redirect } from "next/navigation";
import { dashboardUser } from "@/data/mockData";

/* Sends each role to its own overview. The real role will come from the session. */
function DashboardPage() {
  redirect(`/dashboard/${dashboardUser.role}`);
}

export default DashboardPage;
