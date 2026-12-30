import "server-only";
import type { TOrder, TPayment } from "@/types";
import { getTokenFromServer } from "./authActions";
import authOptions from "./authOptions";
import { sendRequest } from "./utils";

export type TPaymentInput = Pick<
  TPayment,
  | "orderId"
  | "amount"
  | "stripeSessionId"
  | "paymentIntentId"
  | "method"
  | "cardBrand"
>;

/* Server only: it sends the secret that proves Stripe was checked */
async function createPaymentAction(data: TPaymentInput) {
  const token = await getTokenFromServer();
  const options = authOptions(token, "POST", data);

  return sendRequest<TOrder>("/api/payments", {
    ...options,
    headers: {
      ...options.headers,
      "x-payment-secret": process.env.PAYMENT_SECRET as string,
    },
  });
}

export { createPaymentAction };
