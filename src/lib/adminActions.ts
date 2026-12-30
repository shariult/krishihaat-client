import type {
  TBuyerPayment,
  TChartPoint,
  TCrop,
  TPublicBatch,
  TUser,
} from "@/types";
import { getTokenFromServer } from "./authActions";
import { getTokenFromClient } from "./authActionsClient";
import { sendRequest } from "./utils";
import authOptions from "./authOptions";

export type TCropInput = Pick<
  TCrop,
  "name" | "category" | "image" | "season" | "description" | "isActive"
>;

/* ===== used by server components ===== */
async function listCropsAdminAction() {
  const token = await getTokenFromServer();
  return sendRequest<TCrop[]>("/api/admin/crops", authOptions(token));
}

async function listUsersAction(role?: string) {
  const token = await getTokenFromServer();
  const query = role ? `?role=${encodeURIComponent(role)}` : "";
  return sendRequest<TUser[]>(`/api/admin/users${query}`, authOptions(token));
}

export type TAdminStats = {
  totalUsers: number;
  totalOperators: number;
  pendingOperators: number;
  totalBatches: number;
  totalRevenue: number;
  revenueByCategory: TChartPoint[];
  waitingOperators: TUser[];
};

export type TAdminPayments = {
  totalRevenue: number;
  payments: (TBuyerPayment & { buyerName: string; operatorName: string })[];
};

async function getAdminStatsAction() {
  const token = await getTokenFromServer();
  return sendRequest<TAdminStats>("/api/admin/stats", authOptions(token));
}

async function listAllBatchesAction(status?: string) {
  const token = await getTokenFromServer();
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  return sendRequest<TPublicBatch[]>(
    `/api/admin/batches${query}`,
    authOptions(token),
  );
}

async function listAllPaymentsAction(status?: string) {
  const token = await getTokenFromServer();
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  return sendRequest<TAdminPayments>(
    `/api/admin/payments${query}`,
    authOptions(token),
  );
}

/* ===== used by client components ===== */
async function createCropAction(data: TCropInput) {
  const token = await getTokenFromClient();
  return sendRequest<TCrop>("/api/crops", authOptions(token, "POST", data));
}

async function updateCropAction(id: string, data: Partial<TCropInput>) {
  const token = await getTokenFromClient();
  return sendRequest<TCrop>(
    `/api/crops/${id}`,
    authOptions(token, "PATCH", data),
  );
}

async function deleteCropAction(id: string) {
  const token = await getTokenFromClient();
  return sendRequest<TCrop>(`/api/crops/${id}`, authOptions(token, "DELETE"));
}

async function seedDataAction() {
  const token = await getTokenFromClient();
  return sendRequest<{ message: string }>(
    "/api/admin/seed",
    authOptions(token, "POST"),
  );
}

async function verifyUserAction(id: string, isVerified: boolean) {
  const token = await getTokenFromClient();
  return sendRequest(
    `/api/admin/users/${id}/verify`,
    authOptions(token, "PATCH", { isVerified }),
  );
}

export {
  getAdminStatsAction,
  listAllBatchesAction,
  listAllPaymentsAction,
  listCropsAdminAction,
  listUsersAction,
  createCropAction,
  updateCropAction,
  deleteCropAction,
  verifyUserAction,
  seedDataAction,
};
