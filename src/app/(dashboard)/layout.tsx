import React from "react";
import DashboardAside from "@/components/layout/dashboard/DashboardAside";
import DashboardNav from "@/components/layout/dashboard/DashboardNav";

/*
 * #dash-drawer opens the sidebar on mobile.
 * #dash-collapse shrinks it to icons on desktop (CSS only, no state).
 */
function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="drawer group/dash lg:drawer-open">
      <input id="dash-drawer" type="checkbox" className="drawer-toggle" />
      <input id="dash-collapse" type="checkbox" className="hidden" />

      <div className="drawer-content flex min-h-screen min-w-0 flex-col bg-base-100">
        <DashboardNav />
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>

      <DashboardAside />
    </div>
  );
}

export default DashboardLayout;
