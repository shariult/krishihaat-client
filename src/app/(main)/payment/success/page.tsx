import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PiCheckCircleBold, PiWarningBold } from "react-icons/pi";
import Container from "@/components/ui/common/Container";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { orders } from "@/data/mockData";
import { formatDate, formatPrice } from "@/lib/utils";

type PaymentSuccessPageProps = {
  searchParams: Promise<{ refund?: string }>;
};

/*
 * Static preview. Open /payment/success for a normal confirmation and
 * /payment/success?refund=pending for the "sold out, refund pending" case
 * (Challenge 4). The real server redirect will pick the order by tran_id.
 */
async function PaymentSuccessPage(props: PaymentSuccessPageProps) {
  const { refund } = await props.searchParams;
  const isRefund = refund === "pending";
  const order = isRefund ? orders[5] : orders[0];

  const rows = [
    { id: 1, label: "Farm", value: order.farmName },
    { id: 2, label: "Quantity", value: `${order.quantityKg} kg` },
    { id: 3, label: "Harvest date", value: formatDate(order.harvestDate) },
    { id: 4, label: "Transaction ID", value: order.tranId },
  ];

  return (
    <Container className="flex justify-center py-16">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <span
            className={`mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full ${isRefund ? "bg-warning/20 text-warning-content" : "bg-success/15 text-success"}`}
          >
            {isRefund ? (
              <PiWarningBold className="text-4xl text-warning" />
            ) : (
              <PiCheckCircleBold className="text-4xl" />
            )}
          </span>

          <h1 className="heading-2 mb-3">
            {isRefund ? "Sold out, refund pending" : "Payment successful"}
          </h1>
          <p className="mx-auto max-w-[48ch] text-muted">
            {isRefund
              ? "Another buyer paid for the last kilograms a moment before you. Your payment was valid, so it is recorded and your refund is now pending."
              : "Your pre-order is confirmed. The farmer group will pick and dispatch it after the harvest date."}
          </p>
        </div>

        <div className="rounded-box border border-base-300 bg-base-50 p-6">
          <div className="mb-5 flex items-center gap-4 border-b border-base-300 pb-5">
            <Image
              src={order.image}
              alt={order.batchTitle}
              width={72}
              height={72}
              className="h-18 w-18 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-primary">
                {order.cropName}
              </p>
              <p className="heading-3 line-clamp-2">{order.batchTitle}</p>
            </div>
          </div>

          <dl className="space-y-3 text-sm">
            {rows.map((item) => (
              <div key={item.id} className="flex justify-between gap-4">
                <dt className="text-muted">{item.label}</dt>
                <dd className="text-right font-medium break-all">
                  {item.value}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Order status</dt>
              <dd>
                <StatusBadge type="order" status={order.status} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Payment</dt>
              <dd>
                <StatusBadge type="payment" status={order.paymentStatus} />
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-base-300 pt-4 text-base font-semibold">
              <dt>Amount paid</dt>
              <dd>{formatPrice(order.totalAmount)}</dd>
            </div>
          </dl>
        </div>

        <div className="btn-box mt-8 justify-center">
          <Link
            href="/dashboard/user/orders"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            My Orders
          </Link>
          <Link href="/batches" className="btn btn-outline">
            {isRefund ? "Browse other batches" : "Browse more harvests"}
          </Link>
        </div>
      </div>
    </Container>
  );
}

export default PaymentSuccessPage;
