import React from "react";
import Link from "next/link";
import { PiXCircleBold } from "react-icons/pi";
import Container from "@/components/ui/common/Container";

function PaymentFailPage() {
  return (
    <Container className="flex justify-center py-16">
      <div className="w-full max-w-xl text-center">
        <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-error/15 text-error">
          <PiXCircleBold className="text-4xl" />
        </span>

        <h1 className="heading-2 mb-3">Payment failed</h1>
        <p className="mx-auto mb-8 max-w-[48ch] text-muted">
          Something went wrong with the payment, so your order was not
          confirmed. You can check it under My Orders and try again.
        </p>

        <div className="btn-box justify-center">
          <Link
            href="/dashboard/user/orders"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            My Orders
          </Link>
          <Link href="/batches" className="btn btn-outline">
            Browse harvests
          </Link>
        </div>
      </div>
    </Container>
  );
}

export default PaymentFailPage;
