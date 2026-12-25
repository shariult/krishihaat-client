import React from "react";
import Link from "next/link";
import { PiProhibitBold } from "react-icons/pi";
import Container from "@/components/ui/common/Container";
import { orders } from "@/data/mockData";
import { formatPrice } from "@/lib/utils";

/* Static preview: the real page will find the cancelled order by its tran_id */
const order = orders[6];

function PaymentCancelPage() {
  return (
    <Container className="flex justify-center py-16">
      <div className="w-full max-w-xl text-center">
        <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-base-300 text-muted">
          <PiProhibitBold className="text-4xl" />
        </span>

        <h1 className="heading-2 mb-3">Payment cancelled</h1>
        <p className="mx-auto mb-8 max-w-[48ch] text-muted">
          You cancelled the payment before it finished. Nothing was charged,
          and your order was not placed. You can go back to the batch and try
          again whenever you are ready.
        </p>

        <div className="mb-8 rounded-box border border-base-300 bg-base-50 p-5 text-left text-sm">
          <p className="mb-3 font-semibold">{order.batchTitle}</p>
          <dl className="space-y-2">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Quantity</dt>
              <dd className="font-medium">{order.quantityKg} kg</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Order total</dt>
              <dd className="font-medium">{formatPrice(order.totalAmount)}</dd>
            </div>
          </dl>
        </div>

        <div className="btn-box justify-center">
          <Link
            href={`/batches/${order.batchId}`}
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Back to the batch
          </Link>
          <Link href="/batches" className="btn btn-outline">
            Browse harvests
          </Link>
        </div>
      </div>
    </Container>
  );
}

export default PaymentCancelPage;
