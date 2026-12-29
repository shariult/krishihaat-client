"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  PiChartBarBold,
  PiListBold,
  PiSignOutBold,
  PiUserCircleBold,
} from "react-icons/pi";
import CompanyLogo from "@/components/ui/common/CompanyLogo";
import ThemeToggle from "@/components/ui/common/ThemeToggle";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { navLinks } from "@/data/appData";
import authClient from "@/lib/authClient";
import Loading from "@/components/ui/common/Loading";
import UserDemoImg from "@/components/ui/user/UserDemoImg";

function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  function linkClass(href: string) {
    const isActive =
      href === "/" ? pathname === "/" : pathname.startsWith(href);
    return isActive
      ? "bg-primary/10 font-semibold text-primary"
      : "text-base-content";
  }

  const { data: authData, isPending } = authClient.useSession();

  async function signOutHandler() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-50/95 backdrop-blur">
      <nav className="navbar mx-auto max-w-330 px-6" aria-label="Main">
        <div className="navbar-start">
          {/* Mobile hamburger */}
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open menu"
              className="btn btn-ghost px-2 lg:hidden"
            >
              <PiListBold className="text-2xl" />
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content z-50 mt-3 w-56 gap-1 rounded-box border border-base-300 bg-base-50 p-2 shadow-lg"
            >
              {navLinks.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={linkClass(item.href)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <CompanyLogo href="/" />
        </div>

        {/* Desktop links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">
            {navLinks.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className={linkClass(item.href)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {isPending && !authData && (
          <div className="navbar-end">
            <Loading className="flex gap-2 items-center" />
          </div>
        )}

        <div className="navbar-end">
          <ThemeToggle />

          {!isPending && authData?.user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                aria-label="Open account menu"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full ring-2 ring-primary/30">
                  {authData.user.image && (
                    <Image
                      src={authData.user.image}
                      alt={authData.user.name}
                      width={40}
                      height={40}
                    />
                  )}
                  {!authData.user.image && (
                    <UserDemoImg name={authData.user.name} />
                  )}
                </div>
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content z-50 mt-3 w-64 gap-1 rounded-box border border-base-300 bg-base-50 p-2 shadow-lg"
              >
                <li className="pointer-events-none mb-1 border-b border-base-300 pb-3">
                  <div className="flex flex-col items-start gap-1">
                    <span className="text-base font-semibold">
                      {authData?.user.name}
                    </span>
                    <span className="text-xs text-muted">
                      {authData?.user.email}
                    </span>
                    <StatusBadge type="role" status={authData?.user.role} />
                  </div>
                </li>
                <li>
                  <Link href={`/dashboard/${authData?.user.role}`}>
                    <PiChartBarBold className="text-lg" />
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/profile">
                    <PiUserCircleBold className="text-lg" />
                    My Profile
                  </Link>
                </li>
                <li>
                  <button type="button" onClick={signOutHandler}>
                    <PiSignOutBold className="text-lg" />
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link href="/signin" className="btn btn-ghost btn-sm md:btn-md">
                Signin
              </Link>
              <Link
                href="/signup"
                className="btn btn-sm border-0 bg-primary text-primary-content hover:bg-primary-hover md:btn-md"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
