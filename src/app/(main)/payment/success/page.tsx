import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PiCheckCircleBold, PiWarningBold } from "react-icons/pi";
import Container from "@/components/ui/common/Container";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { stripe } from "@/lib/stripe";
import { getOrderAction } from "@/lib/orderActions";
import { createPaymentAction } from "@/lib/paymentActions";
import { formatDate, formatPrice } from "@/lib/utils";
import placeholder from "@/assets/img/placeholder.svg";

async function verifyPayment(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent.payment_method"],
    });
    if (session.payment_status !== "paid") return null;

    const orderId = session.metadata?.orderId;
    const intent = session.payment_intent;
    if (!orderId || !intent || typeof intent === "string") return null;

    const paymentMethod =
      typeof intent.payment_method === "object" ? intent.payment_method : null;

    // saving twice is safe: the API ignores a session it already has
    const saved = await createPaymentAction({
      orderId,
      amount: (session.amount_total ?? 0) / 100,
      stripeSessionId: sessionId,
      paymentIntentId: intent.id,
      method: paymentMethod?.type,
      cardBrand: paymentMethod?.card?.brand,
    });
    if (!saved.isSuccess) throw new Error(saved.error.message);

    // read again, to show the order as it is now
    const res = await getOrderAction(orderId);
    return res.isSuccess ? res.data : null;
  } catch (err) {
    console.error("Payment verification failed:", err);
    return null;
  }
}

async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const order = session_id ? await verifyPayment(session_id) : null;

  if (!order) {
    return (
      <Container className="flex justify-center py-16">
        <div className="w-full max-w-xl text-center">
          <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-error/15 text-error">
            <PiWarningBold className="text-4xl" />
          </span>
          <h1 className="heading-2 mb-3">We couldn&apos;t confirm your payment</h1>
          <p className="mx-auto mb-8 max-w-[48ch] text-muted">
            If you were charged, reload this page in a few minutes or contact
            support.
          </p>
          <Link href="/dashboard/user/orders" className="btn btn-outline">
            My Orders
          </Link>
        </div>
      </Container>
    );
  }

  const isRefund = order.paymentStatus === "refund_pending";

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
              ? "The batch ran out or closed before your payment completed. Your payment was valid, so it is recorded and your refund is now pending."
              : "Your pre-order is confirmed. The farmer group will pick and dispatch it after the harvest date."}
          </p>
        </div>

        <div className="rounded-box border border-base-300 bg-base-50 p-6">
          <div className="mb-5 flex items-center gap-4 border-b border-base-300 pb-5">
            <Image
              src={order.image || placeholder}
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
