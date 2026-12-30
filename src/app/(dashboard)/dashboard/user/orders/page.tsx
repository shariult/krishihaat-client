import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PiClipboardTextBold } from "react-icons/pi";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { orderFilterOptions } from "@/data/appData";
import placeholder from "@/assets/img/placeholder.svg";
import EmptyData from "@/components/ui/common/EmptyData";
import { listMyOrdersAction } from "@/lib/orderActions";
import { formatDate, formatPrice } from "@/lib/utils";
import PayButton from "./_components/PayButton";

type UserOrdersPageProps = {
  searchParams: Promise<{ status?: string }>;
};

/* The status tabs are links, so the filter lives in the URL: ?status=confirmed */
async function UserOrdersPage(props: UserOrdersPageProps) {
  const { status = "" } = await props.searchParams;
  const res = await listMyOrdersAction(status);
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const orders = res.data;

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">My orders</h1>
        <p className="text-muted">Every pre-order you placed, and where it is now.</p>
      </div>

      <div role="tablist" className="tabs tabs-border mb-6 overflow-x-auto">
        {orderFilterOptions.map((item) => (
          <Link
            key={item.value}
            role="tab"
            href={
              item.value
                ? `/dashboard/user/orders?status=${item.value}`
                : "/dashboard/user/orders"
            }
            className={`tab whitespace-nowrap ${status === item.value ? "tab-active font-semibold" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {orders.length > 0 ? (
        <>
          {/* Table: tablet and desktop */}
          <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-50 md:block">
            <table className="table">
              <thead>
                <tr>
                  <th>Batch</th>
                  <th>Farm</th>
                  <th>Kg</th>
                  <th>Total</th>
                  <th>Harvest date</th>
                  <th>Order</th>
                  <th>Payment</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <div className="flex min-w-60 items-center gap-3">
                        <Image
                          src={order.image || placeholder}
                          alt={order.batchTitle}
                          width={48}
                          height={48}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                        <span className="line-clamp-2 font-medium">
                          {order.batchTitle}
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap">{order.farmName}</td>
                    <td>{order.quantityKg}</td>
                    <td className="whitespace-nowrap font-medium">
                      {formatPrice(order.totalAmount)}
                    </td>
                    <td className="whitespace-nowrap">
                      {formatDate(order.harvestDate)}
                    </td>
                    <td>
                      <StatusBadge type="order" status={order.status} />
                    </td>
                    <td>
                      <StatusBadge type="payment" status={order.paymentStatus} />
                    </td>
                    <td>
                      {order.status === "pending" &&
                      order.paymentStatus === "unpaid" ? (
                        <PayButton orderId={order._id} />
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: mobile */}
          <ul className="space-y-4 md:hidden">
            {orders.map((order) => (
              <li
                key={order._id}
                className="rounded-box border border-base-300 bg-base-50 p-4"
              >
                <div className="mb-3 flex items-center gap-3">
                  <Image
                    src={order.image || placeholder}
                    alt={order.batchTitle}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="line-clamp-2 font-semibold">
                      {order.batchTitle}
                    </p>
                    <p className="text-sm text-muted">{order.farmName}</p>
                  </div>
                </div>
                <dl className="mb-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-muted">Quantity</dt>
                    <dd className="font-medium">{order.quantityKg} kg</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Total</dt>
                    <dd className="font-medium">
                      {formatPrice(order.totalAmount)}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted">Harvest date</dt>
                    <dd className="font-medium">
                      {formatDate(order.harvestDate)}
                    </dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge type="order" status={order.status} />
                  <StatusBadge type="payment" status={order.paymentStatus} />
                </div>
                {order.status === "pending" &&
                  order.paymentStatus === "unpaid" && (
                    <div className="mt-3">
                      <PayButton orderId={order._id} />
                    </div>
                  )}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-50 px-6 py-16 text-center">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
            <PiClipboardTextBold className="text-3xl" />
          </span>
          <h2 className="heading-3 mb-2">No orders here yet</h2>
          <p className="mb-6 max-w-[40ch] text-muted">
            Orders with this status will show up here. You can browse open
            harvests and place a pre-order any time.
          </p>
          <Link
            href="/batches"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Browse Harvests
          </Link>
        </div>
      )}
    </>
  );
}

export default UserOrdersPage;
