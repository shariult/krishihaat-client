import React from "react";
import Link from "next/link";
import { PiProhibitBold } from "react-icons/pi";
import Container from "@/components/ui/common/Container";

function PaymentCancelPage() {
  return (
    <Container className="flex justify-center py-16">
      <div className="w-full max-w-xl text-center">
        <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-base-300 text-muted">
          <PiProhibitBold className="text-4xl" />
        </span>

        <h1 className="heading-2 mb-3">Payment cancelled</h1>
        <p className="mx-auto mb-8 max-w-[48ch] text-muted">
          You cancelled the payment before it finished. Nothing was charged. Your
          order is still waiting, and you can pay for it from My Orders.
        </p>

        <div className="btn-box justify-center">
          <Link
            href="/dashboard/user/orders"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Try again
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
