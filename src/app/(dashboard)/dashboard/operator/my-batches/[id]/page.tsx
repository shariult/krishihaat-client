import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PiArrowLeftBold,
  PiBasketBold,
  PiClipboardTextBold,
  PiCoinsBold,
  PiScalesBold,
  PiUsersBold,
} from "react-icons/pi";
import StatCard from "@/components/ui/common/StatCard";
import StatusBadge from "@/components/ui/common/StatusBadge";
import EmptyData from "@/components/ui/common/EmptyData";
import { getBatchOrdersAction } from "@/lib/batchActions";
import { formatDate, formatPrice } from "@/lib/utils";
import { TStat } from "@/types";

type BatchOrdersPageProps = {
  params: Promise<{ id: string }>;
};

async function BatchOrdersPage(props: BatchOrdersPageProps) {
  const { id } = await props.params;
  const res = await getBatchOrdersAction(id);

  if (!res.isSuccess) {
    // 404 is also another operator's batch, 400 is an invalid id
    if (res.error.status === 404 || res.error.status === 400) notFound();
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const { batch, revenue, orders: batchOrders } = res.data;

  const summary: TStat[] = [
    {
      id: 1,
      label: "Total Orders",
      value: String(batchOrders.length),
      icon: PiClipboardTextBold,
    },
    {
      id: 2,
      label: "Kg Sold",
      value: `${(batch.totalKg - batch.availableKg).toLocaleString("en-IN")} kg`,
      icon: PiScalesBold,
    },
    {
      id: 3,
      label: "Kg Left",
      value: `${batch.availableKg.toLocaleString("en-IN")} kg`,
      icon: PiBasketBold,
    },
    {
      id: 4,
      label: "Revenue",
      value: formatPrice(revenue),
      icon: PiCoinsBold,
    },
  ];

  return (
    <>
      <Link
        href="/dashboard/operator/my-batches"
        className="btn btn-ghost btn-sm mb-4 -ml-3"
      >
        <PiArrowLeftBold />
        Back to my batches
      </Link>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="heading-2">Batch orders</h1>
          <p className="text-muted">{batch.title}</p>
          <p className="text-sm text-muted">
            Harvest {formatDate(batch.harvestDate)}
          </p>
        </div>
        <StatusBadge type="batch" status={batch.status} />
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {batchOrders.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-50">
          <table className="table">
            <thead>
              <tr>
                <th>Buyer</th>
                <th>Phone</th>
                <th>District</th>
                <th>Delivery address</th>
                <th>Kg</th>
                <th>Amount</th>
                <th>Order</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {batchOrders.map((order) => (
                <tr key={order._id}>
                  <td className="font-medium whitespace-nowrap">
                    {order.buyerName}
                  </td>
                  <td className="whitespace-nowrap">{order.buyerPhone}</td>
                  <td className="whitespace-nowrap">{order.deliveryDistrict}</td>
                  <td className="min-w-56">{order.deliveryAddress}</td>
                  <td>{order.quantityKg}</td>
                  <td className="font-medium whitespace-nowrap">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td>
                    <StatusBadge type="order" status={order.status} />
                  </td>
                  <td>
                    <StatusBadge type="payment" status={order.paymentStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-50 px-6 py-16 text-center">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
            <PiUsersBold className="text-3xl" />
          </span>
          <h2 className="heading-3 mb-2">No orders yet</h2>
          <p className="max-w-[40ch] text-muted">
            Buyers who pre-order this batch will appear here with their
            delivery details.
          </p>
        </div>
      )}
    </>
  );
}

export default BatchOrdersPage;
