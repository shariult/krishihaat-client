import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PiPlusBold, PiWarningBold } from "react-icons/pi";
import StatCard from "@/components/ui/common/StatCard";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { dashboardUser, operatorBatches, operatorStats } from "@/data/mockData";
import { formatDate, formatPrice } from "@/lib/utils";

const latestBatches = operatorBatches.slice(0, 4);

function OperatorOverviewPage() {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="heading-2">Overview</h1>
          <p className="text-muted">{dashboardUser.farmName}</p>
        </div>
        <Link
          href="/dashboard/operator/add-batch"
          className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
        >
          <PiPlusBold />
          Add Batch
        </Link>
      </div>

      {/* Shown only to operators the admin has not verified yet */}
      {!dashboardUser.isVerified && (
        <div role="alert" className="alert alert-warning alert-soft mb-8">
          <PiWarningBold className="text-xl" />
          <span>
            Your account is waiting for admin verification. You can create
            batches after you are verified.
          </span>
        </div>
      )}

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {operatorStats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="rounded-box border border-base-300 bg-base-50 p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="heading-3">Your latest batches</h2>
          <Link
            href="/dashboard/operator/my-batches"
            className="btn btn-outline btn-sm"
          >
            Manage batches
          </Link>
        </div>

        <ul className="divide-y divide-base-300">
          {latestBatches.map((batch) => (
            <li
              key={batch._id}
              className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0"
            >
              <Image
                src={batch.image}
                alt={batch.title}
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-semibold">{batch.title}</p>
                <p className="text-sm text-muted">
                  {formatPrice(batch.pricePerKg)} /kg &middot; harvest{" "}
                  {formatDate(batch.harvestDate)}
                </p>
              </div>
              <StatusBadge type="batch" status={batch.status} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default OperatorOverviewPage;
