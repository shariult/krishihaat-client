import React from "react";
import Link from "next/link";
import Image from "next/image";
import StatCard from "@/components/ui/common/StatCard";
import { adminStats, revenueByCategory, users } from "@/data/mockData";
import { formatDate } from "@/lib/utils";
import RevenueChart from "./_components/RevenueChart";

const pendingOperators = users.filter(
  (user) => user.role === "operator" && !user.isVerified,
);

function AdminOverviewPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">Platform overview</h1>
        <p className="text-muted">Users, batches and revenue across KrishiHaat.</p>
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
          <RevenueChart data={revenueByCategory} />
        </div>

        <div className="rounded-box border border-base-300 bg-base-50 p-6">
          <h2 className="heading-3 mb-1">Waiting for verification</h2>
          <p className="mb-5 text-sm text-muted">
            Operators cannot post batches until you verify them.
          </p>

          <ul className="mb-5 space-y-4">
            {pendingOperators.map((user) => (
              <li key={user._id} className="flex items-center gap-3">
                <Image
                  src={user.image}
                  alt={user.name}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="line-clamp-1 font-medium">{user.farmName}</p>
                  <p className="text-sm text-muted">
                    {user.name} &middot; joined {formatDate(user.createdAt)}
                  </p>
                </div>
              </li>
            ))}
          </ul>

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
