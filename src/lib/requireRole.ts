import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/authActions";
import type { TRole } from "@/types";

/* Sends a logged out user to signin, and a wrong role to its own dashboard */
async function requireRole(role: TRole) {
  const session = await getCurrentUser();

  if (!session) redirect("/signin?toast=auth");
  if (session.user.role !== role) redirect("/dashboard");

  return session.user;
}

export default requireRole;
