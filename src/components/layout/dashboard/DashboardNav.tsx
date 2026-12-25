import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  PiHouseBold,
  PiListBold,
  PiSidebarSimpleBold,
  PiSignOutBold,
  PiUserBold,
} from "react-icons/pi";
import ThemeToggle from "@/components/ui/common/ThemeToggle";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { dashboardUser } from "@/data/mockData";

type DashboardNavProps = {
  className?: string;
} & ComponentPropsWithoutRef<"header">;

function DashboardNav(props: DashboardNavProps) {
  const { className, ...rest } = props;
  const user = dashboardUser;

  return (
    <header
      className={`sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-base-300 bg-base-50/90 px-4 backdrop-blur md:px-8 ${className ? className : ""}`}
      {...rest}
    >
      {/* mobile: open the sidebar drawer */}
      <label
        htmlFor="dash-drawer"
        className="btn btn-ghost btn-square lg:hidden"
        aria-label="Open sidebar"
      >
        <PiListBold className="text-xl" />
      </label>

      {/* desktop: collapse or expand the sidebar */}
      <label
        htmlFor="dash-collapse"
        className="btn btn-ghost btn-square hidden lg:inline-flex"
        aria-label="Collapse or expand sidebar"
      >
        <PiSidebarSimpleBold className="text-xl" />
      </label>

      <Link href="/" className="btn btn-ghost btn-sm">
        <PiHouseBold className="text-lg" />
        <span className="hidden sm:inline">Back to Home</span>
      </Link>

      <div className="ml-auto flex items-center gap-2 sm:gap-4">
        <ThemeToggle />

        <div className="dropdown dropdown-end">
          <button
            type="button"
            tabIndex={0}
            className="flex items-center gap-3 rounded-full p-1 hover:bg-base-200 sm:pr-3"
            aria-label="Account menu"
          >
            <span className="avatar">
              <span className="w-9 rounded-full ring-2 ring-primary/30">
                <Image
                  src={user.image}
                  alt={user.name}
                  width={36}
                  height={36}
                />
              </span>
            </span>
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-sm font-medium">{user.name}</span>
              <StatusBadge
                type="role"
                status={user.role}
                className="badge-xs mt-0.5"
              />
            </span>
          </button>

          <ul
            tabIndex={0}
            className="menu dropdown-content z-10 mt-3 w-52 gap-0.5 rounded-box border border-base-300 bg-base-50 p-2 shadow-lg"
          >
            <li>
              <Link href="/dashboard/profile">
                <PiUserBold />
                My Profile
              </Link>
            </li>
            <li>
              <button type="button">
                <PiSignOutBold />
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default DashboardNav;
