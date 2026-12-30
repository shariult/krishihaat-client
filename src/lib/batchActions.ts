import type { TBatch, TCrop } from "@/types";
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
  listCropsAction,
  listOperatorBatchesAction,
  createBatchAction,
  updateBatchAction,
  deleteBatchAction,
  updateBatchStatusAction,
};
