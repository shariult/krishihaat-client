import React from "react";
import Link from "next/link";
import Image from "next/image";
import StatCard from "@/components/ui/common/StatCard";
import StatusBadge from "@/components/ui/common/StatusBadge";
import {
  PiClipboardTextBold,
  PiCoinsBold,
  PiScalesBold,
  PiTruckBold,
} from "react-icons/pi";
import placeholder from "@/assets/img/placeholder.svg";
import EmptyData from "@/components/ui/common/EmptyData";
import { getMyStatsAction, listMyOrdersAction } from "@/lib/orderActions";
import { formatDate, formatPrice } from "@/lib/utils";
import type { TStat } from "@/types";

async function UserOverviewPage() {
  const [statsRes, ordersRes] = await Promise.all([
    getMyStatsAction(),
    listMyOrdersAction(),
  ]);
  if (!statsRes.isSuccess) {
    return <EmptyData message={statsRes.error.message} isError hideBtn />;
  }
  if (!ordersRes.isSuccess) {
    return <EmptyData message={ordersRes.error.message} isError hideBtn />;
  }

  const { totalOrders, activeOrders, totalKg, totalSpent } = statsRes.data;
  const userStats: TStat[] = [
    {
      id: 1,
      label: "Total Orders",
      value: String(totalOrders),
      icon: PiClipboardTextBold,
    },
    {
      id: 2,
      label: "Active Orders",
      value: String(activeOrders),
      icon: PiTruckBold,
    },
    {
      id: 3,
      label: "Total Kg Purchased",
      value: `${totalKg.toLocaleString("en-IN")} kg`,
      icon: PiScalesBold,
    },
    {
      id: 4,
      label: "Total Spent",
      value: formatPrice(totalSpent),
      icon: PiCoinsBold,
    },
  ];
  const recentOrders = ordersRes.data.slice(0, 4);

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">Overview</h1>
        <p className="text-muted">Your pre-orders at a glance.</p>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {userStats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="rounded-box border border-base-300 bg-base-50 p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="heading-3">Recent orders</h2>
          <Link href="/dashboard/user/orders" className="btn btn-outline btn-sm">
            View all orders
          </Link>
        </div>

        {recentOrders.length > 0 ? (
          <ul className="divide-y divide-base-300">
            {recentOrders.map((order) => (
              <li
                key={order._id}
                className="flex flex-wrap items-center gap-4 py-4 first:pt-0 last:pb-0"
              >
                <Image
                  src={order.image || placeholder}
                  alt={order.batchTitle}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-semibold">{order.batchTitle}</p>
                  <p className="text-sm text-muted">
                    {order.quantityKg} kg &middot; {formatPrice(order.totalAmount)}{" "}
                    &middot; {formatDate(order.createdAt)}
                  </p>
                </div>
                <StatusBadge type="order" status={order.status} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">You have not placed any orders yet.</p>
        )}

        <div className="mt-6 rounded-box bg-base-200 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="mb-3 text-muted sm:mb-0">
            Looking for something new? Fresh batches are posted every week.
          </p>
          <Link
            href="/batches"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Browse Harvests
          </Link>
        </div>
      </div>
    </>
  );
}

export default UserOverviewPage;
