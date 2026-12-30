import type { TBuyerOrder, TBuyerPayment, TOrder } from "@/types";
import { getTokenFromServer } from "./authActions";
import { getTokenFromClient } from "./authActionsClient";
import authOptions from "./authOptions";
import { sendRequest } from "./utils";

export type TOrderInput = Pick<
  TOrder,
  | "batchId"
  | "buyerPhone"
  | "deliveryAddress"
  | "deliveryDistrict"
  | "quantityKg"
>;

export type TBuyerStats = {
  totalOrders: number;
  activeOrders: number;
  totalKg: number;
  totalSpent: number;
};

/* ===== used by server components ===== */
async function listMyOrdersAction(status?: string) {
  const token = await getTokenFromServer();
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  return sendRequest<TBuyerOrder[]>(
    `/api/orders/my${query}`,
    authOptions(token),
  );
}

async function getMyStatsAction() {
  const token = await getTokenFromServer();
  return sendRequest<TBuyerStats>("/api/orders/my/stats", authOptions(token));
}

async function listMyPaymentsAction() {
  const token = await getTokenFromServer();
  return sendRequest<TBuyerPayment[]>("/api/payments/my", authOptions(token));
}

/* ===== used by client components ===== */
async function createOrderAction(data: TOrderInput) {
  const token = await getTokenFromClient();
  return sendRequest<TOrder>("/api/orders", authOptions(token, "POST", data));
}

export {
  listMyOrdersAction,
  getMyStatsAction,
  listMyPaymentsAction,
  createOrderAction,
};
