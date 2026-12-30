import React from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/authActions";
import DashboardAside from "@/components/layout/dashboard/DashboardAside";
import DashboardNav from "@/components/layout/dashboard/DashboardNav";

import type { TRole } from "@/types";

/*
 * #dash-drawer opens the sidebar on mobile.
 * #dash-collapse shrinks it to icons on desktop (CSS only, no state).
 */
async function DashboardLayout({ children }: LayoutProps<"/">) {
  const session = await getCurrentUser();
  if (!session) redirect("/signin?toast=auth");

  return (
    <div className="drawer group/dash lg:drawer-open">
      <input id="dash-drawer" type="checkbox" className="drawer-toggle" />
      <input id="dash-collapse" type="checkbox" className="hidden" />

      <div className="drawer-content flex min-h-screen min-w-0 flex-col bg-base-100">
        <DashboardNav user={session.user} />
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>

      <DashboardAside role={session.user.role as TRole} />
    </div>
  );
}

export default DashboardLayout;
