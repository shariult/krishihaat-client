"use client";

import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PiSignOutBold, PiUserBold } from "react-icons/pi";
import CompanyLogo from "@/components/ui/common/CompanyLogo";
import { LogoSvg } from "@/components/ui/common/SVGIcons";
import {
  adminSidebarConfig,
  operatorSidebarConfig,
  userSidebarConfig,
} from "@/data/dashboardSidebar";
import useSignOut from "@/components/ui/user/useSignOut";
import type { TRole } from "@/types";

type DashboardAsideProps = {
  role: TRole;
  className?: string;
} & ComponentPropsWithoutRef<"div">;

/* The "collapsed" state is the #dash-collapse checkbox in the dashboard layout */
const hideWhenCollapsed = "group-has-[#dash-collapse:checked]/dash:lg:hidden";

const sidebars = {
  user: userSidebarConfig,
  operator: operatorSidebarConfig,
  admin: adminSidebarConfig,
};

function DashboardAside(props: DashboardAsideProps) {
  const { role, className, ...rest } = props;
  const signOut = useSignOut();
  const pathname = usePathname();
  const sidebarConfig = sidebars[role];

  function linkClass(href: string, isOverview: boolean) {
    const isActive = isOverview
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
    return isActive ? "bg-primary/10 font-semibold text-primary" : "font-medium";
  }

  return (
    <div className={`drawer-side z-40 ${className ? className : ""}`} {...rest}>
      <label
        htmlFor="dash-drawer"
        aria-label="Close sidebar"
        className="drawer-overlay"
      ></label>

      <aside className="flex h-full w-64 flex-col border-r border-base-300 bg-base-50 group-has-[#dash-collapse:checked]/dash:lg:w-[4.5rem]">
        <div className="flex h-16 items-center border-b border-base-300 px-5">
          <CompanyLogo href="/" className={hideWhenCollapsed} />
          <Link
            href="/"
            aria-label="KrishiHaat home"
            className="hidden text-primary group-has-[#dash-collapse:checked]/dash:lg:block"
          >
            <LogoSvg className="h-9 w-9" />
          </Link>
        </div>

        <nav
          className="flex-1 overflow-y-auto p-3"
          aria-label={`${sidebarConfig.role} dashboard`}
        >
          <p
            className={`px-3 pt-3 pb-2 text-xs font-medium text-muted capitalize ${hideWhenCollapsed}`}
          >
            {sidebarConfig.role}
          </p>
          <ul className="menu w-full gap-1 p-0">
            {sidebarConfig.links.map((link, index) => {
              const Icon = link.icon;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    title={link.label}
                    className={linkClass(link.href, index === 0)}
                  >
                    <Icon className="shrink-0 text-xl" />
                    <span className={hideWhenCollapsed}>{link.label}</span>
                  </Link>
                </li>
              );
            })}

            {/* common to every role */}
            <li>
              <Link
                href="/dashboard/profile"
                title="My Profile"
                className={linkClass("/dashboard/profile", false)}
              >
                <PiUserBold className="shrink-0 text-xl" />
                <span className={hideWhenCollapsed}>My Profile</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="border-t border-base-300 p-3">
          <ul className="menu w-full gap-1 p-0">
            <li>
              <button type="button" title="Logout" onClick={signOut}>
                <PiSignOutBold className="shrink-0 text-xl" />
                <span className={hideWhenCollapsed}>Logout</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

export default DashboardAside;
