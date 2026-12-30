import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  PiBasketBold,
  PiCoinsBold,
  PiStorefrontBold,
  PiUsersBold,
} from "react-icons/pi";
import EmptyData from "@/components/ui/common/EmptyData";
import StatCard from "@/components/ui/common/StatCard";
import UserDemoImg from "@/components/ui/user/UserDemoImg";
import { getAdminStatsAction } from "@/lib/adminActions";
import { formatDate, formatPrice } from "@/lib/utils";
import type { TStat } from "@/types";
import RevenueChart from "./_components/RevenueChart";
import SeedButton from "./_components/SeedButton";

async function AdminOverviewPage() {
  const res = await getAdminStatsAction();
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const stats = res.data;

  const adminStats: TStat[] = [
    {
      id: 1,
      label: "Total Users",
      value: String(stats.totalUsers),
      icon: PiUsersBold,
    },
    {
      id: 2,
      label: "Total Operators",
      value: String(stats.totalOperators),
      hint: `${stats.pendingOperators} waiting for verification`,
      icon: PiStorefrontBold,
    },
    {
      id: 3,
      label: "Total Batches",
      value: String(stats.totalBatches),
      icon: PiBasketBold,
    },
    {
      id: 4,
      label: "Total Revenue",
      value: formatPrice(stats.totalRevenue),
      icon: PiCoinsBold,
    },
  ];
  const pendingOperators = stats.waitingOperators;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="heading-2">Platform overview</h1>
          <p className="text-muted">
            Users, batches and revenue across KrishiHaat.
          </p>
        </div>
        <SeedButton />
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-box border border-base-300 bg-base-50 p-6 xl:col-span-2">
          <h2 className="heading-3 mb-1">Revenue by crop category</h2>
          <p className="mb-6 text-sm text-muted">
            Sum of valid payments, in BDT.
          </p>
          {stats.revenueByCategory.length > 0 ? (
            <RevenueChart data={stats.revenueByCategory} />
          ) : (
            <p className="text-muted">No payments yet.</p>
          )}
        </div>

        <div className="rounded-box border border-base-300 bg-base-50 p-6">
          <h2 className="heading-3 mb-1">Waiting for verification</h2>
          <p className="mb-5 text-sm text-muted">
            Operators cannot post batches until you verify them.
          </p>

          {pendingOperators.length > 0 ? (
            <ul className="mb-5 space-y-4">
              {pendingOperators.map((user) => (
                <li key={user._id} className="flex items-center gap-3">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name}
                      width={44}
                      height={44}
                      className="h-11 w-11 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <UserDemoImg name={user.name} className="shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="line-clamp-1 font-medium">{user.farmName}</p>
                    <p className="text-sm text-muted">
                      {user.name} &middot; joined {formatDate(user.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mb-5 text-sm">Every operator is verified.</p>
          )}

          <Link
            href="/dashboard/admin/users?role=operator"
            className="btn btn-outline btn-block"
          >
            Review operators
          </Link>
        </div>
      </div>
    </>
  );
}

export default AdminOverviewPage;
