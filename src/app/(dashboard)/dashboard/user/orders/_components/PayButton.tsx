"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { PiCreditCardBold } from "react-icons/pi";

function PayButton({ orderId }: { orderId: string }) {
  const [isPaying, setIsPaying] = useState(false);

  async function handlePay() {
    try {
      setIsPaying(true);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }), // only send the ID
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not start payment");

      window.location.href = data.url; // go to Stripe Checkout
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Payment failed");
      setIsPaying(false);
    }
  }

  return (
    <button
      type="button"
      className="btn btn-sm border-0 bg-primary whitespace-nowrap text-primary-content hover:bg-primary-hover"
      disabled={isPaying}
      onClick={handlePay}
    >
      {isPaying ? (
        <span className="loading loading-spinner loading-xs" />
      ) : (
        <PiCreditCardBold />
      )}
      Pay Now
    </button>
  );
}

export default PayButton;
