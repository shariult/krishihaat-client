import type { TBatch, TCrop, TOrder, TPublicBatch } from "@/types";
import { getTokenFromServer } from "./authActions";
import { getTokenFromClient } from "./authActionsClient";
import authOptions from "./authOptions";
import { sendRequest } from "./utils";

/* The API fills in the crop name and category */
export type TOperatorBatch = Omit<TBatch, "cropId"> & {
  cropId: Pick<TCrop, "_id" | "name" | "category"> | null;
};

export type TBatchInput = Pick<
  TBatch,
  | "title"
  | "description"
  | "image"
  | "district"
  | "harvestDate"
  | "totalKg"
  | "pricePerKg"
  | "minOrderKg"
  | "deliveryCharge"
>;

export type TBatchList = {
  batches: TPublicBatch[];
  total: number;
  page: number;
  totalPages: number;
};

/* ===== public, used by server components ===== */
async function listBatchesAction(query: Record<string, string> = {}) {
  const params = new URLSearchParams(query);
  return sendRequest<TBatchList>(`/api/batches?${params}`, {
    cache: "no-store",
  });
}

async function getBatchAction(id: string) {
  return sendRequest<TPublicBatch>(`/api/batches/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
}

/* ===== used by server components ===== */
async function listCropsAction() {
  return sendRequest<TCrop[]>("/api/crops", { cache: "no-store" });
}

async function listOperatorBatchesAction() {
  const token = await getTokenFromServer();
  return sendRequest<TOperatorBatch[]>(
    "/api/operator/batches",
    authOptions(token),
  );
}

export type TOperatorStats = {
  totalBatches: number;
  openBatches: number;
  totalKgSold: number;
  totalRevenue: number;
};

export type TBatchOrders = {
  batch: TBatch;
  revenue: number;
  orders: (TOrder & { buyerName: string })[];
};

async function getOperatorStatsAction() {
  const token = await getTokenFromServer();
  return sendRequest<TOperatorStats>("/api/operator/stats", authOptions(token));
}

async function getBatchOrdersAction(id: string) {
  const token = await getTokenFromServer();
  return sendRequest<TBatchOrders>(
    `/api/batches/${encodeURIComponent(id)}/orders`,
    authOptions(token),
  );
}

/* ===== used by client components ===== */
async function createBatchAction(data: TBatchInput & { cropId: string }) {
  const token = await getTokenFromClient();
  return sendRequest<TBatch>("/api/batches", authOptions(token, "POST", data));
}

async function updateBatchAction(id: string, data: TBatchInput) {
  const token = await getTokenFromClient();
  return sendRequest<TBatch>(
    `/api/batches/${id}`,
    authOptions(token, "PATCH", data),
  );
}

async function deleteBatchAction(id: string) {
  const token = await getTokenFromClient();
  return sendRequest<TBatch>(
    `/api/batches/${id}`,
    authOptions(token, "DELETE"),
  );
}

async function updateBatchStatusAction(id: string, status: TBatch["status"]) {
  const token = await getTokenFromClient();
  return sendRequest<TBatch>(
    `/api/batches/${id}/status`,
    authOptions(token, "PATCH", { status }),
  );
}

export {
  getOperatorStatsAction,
  getBatchOrdersAction,
  listBatchesAction,
  getBatchAction,
  listCropsAction,
  listOperatorBatchesAction,
  createBatchAction,
  updateBatchAction,
  deleteBatchAction,
  updateBatchStatusAction,
};
