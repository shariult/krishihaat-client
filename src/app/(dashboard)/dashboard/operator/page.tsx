import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  PiBasketBold,
  PiCoinsBold,
  PiPlusBold,
  PiScalesBold,
  PiStorefrontBold,
} from "react-icons/pi";
import placeholder from "@/assets/img/placeholder.svg";
import EmptyData from "@/components/ui/common/EmptyData";
import StatCard from "@/components/ui/common/StatCard";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { getCurrentUser } from "@/lib/authActions";
import {
  getOperatorStatsAction,
  listOperatorBatchesAction,
} from "@/lib/batchActions";
import { formatDate, formatPrice } from "@/lib/utils";
import type { TStat } from "@/types";

async function OperatorOverviewPage() {
  const [session, statsRes, batchesRes] = await Promise.all([
    getCurrentUser(),
    getOperatorStatsAction(),
    listOperatorBatchesAction(),
  ]);
  if (!statsRes.isSuccess) {
    return <EmptyData message={statsRes.error.message} isError hideBtn />;
  }
  if (!batchesRes.isSuccess) {
    return <EmptyData message={batchesRes.error.message} isError hideBtn />;
  }

  const { totalBatches, openBatches, totalKgSold, totalRevenue } =
    statsRes.data;
  const operatorStats: TStat[] = [
    {
      id: 1,
      label: "Total Batches",
      value: String(totalBatches),
      icon: PiBasketBold,
    },
    {
      id: 2,
      label: "Open Batches",
      value: String(openBatches),
      icon: PiStorefrontBold,
    },
    {
      id: 3,
      label: "Total Kg Sold",
      value: `${totalKgSold.toLocaleString("en-IN")} kg`,
      icon: PiScalesBold,
    },
    {
      id: 4,
      label: "Total Revenue",
      value: formatPrice(totalRevenue),
      icon: PiCoinsBold,
    },
  ];
  const latestBatches = batchesRes.data.slice(0, 4);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="heading-2">Overview</h1>
          <p className="text-muted">{session?.user.farmName}</p>
        </div>
        <Link
          href="/dashboard/operator/add-batch"
          className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
        >
          <PiPlusBold />
          Add Batch
        </Link>
      </div>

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

        {latestBatches.length > 0 ? (
          <ul className="divide-y divide-base-300">
            {latestBatches.map((batch) => (
              <li
                key={batch._id}
                className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0"
              >
                <Image
                  src={batch.image || placeholder}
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
        ) : (
          <p className="text-muted">You have not added any batches yet.</p>
        )}
      </div>
    </>
  );
}

export default OperatorOverviewPage;
