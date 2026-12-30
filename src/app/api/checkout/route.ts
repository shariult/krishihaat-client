import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getOrderAction } from "@/lib/orderActions";

export async function POST(req: Request) {
  try {
    const origin = req.headers.get("origin");
    const { orderId } = await req.json();

    const resData = await getOrderAction(orderId);
    if (!resData.isSuccess || !resData.data) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    const order = resData.data;

    if (order.paymentStatus !== "unpaid" || order.status !== "pending") {
      return NextResponse.json(
        { error: "This order cannot be paid" },
        { status: 400 },
      );
    }
    if (order.batchStatus !== "open" || order.availableKg < order.quantityKg) {
      return NextResponse.json(
        { error: "This batch no longer has enough stock" },
        { status: 400 },
      );
    }

    const checkout = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "bdt",
            product_data: {
              name: `${order.batchTitle} (${order.quantityKg} kg, with delivery)`,
            },
            unit_amount: Math.round(order.totalAmount * 100), // poisha
          },
          quantity: 1,
        },
      ],
      metadata: { orderId: String(order._id) },
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment/cancel`,
    });

    return NextResponse.json({ url: checkout.url });
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
