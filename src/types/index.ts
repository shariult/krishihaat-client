import { IconType } from "react-icons/lib";

type TBreadCrumbs = {
  id: number;
  label: string;
  slug?: string;
};

type TPaginatedData<T> = {
  data: T[];
  perPage: number;
  page: number;
  total: number;
  lastPage: number;
  from: number;
  to: number;
};

type TPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

type TSelectOption = {
  value: string;
  label: string;
};

type TNavLink = {
  id: number;
  label: string;
  href: string;
};

type TSocialLink = {
  id: number;
  label: string;
  href: string;
  icon: IconType;
};

type TRole = "user" | "operator" | "admin";

type TCropCategoryName =
  | "Fruit"
  | "Vegetable"
  | "Rice & Grain"
  | "Fish"
  | "Honey & Dairy"
  | "Spice";

type TBatchStatus = "open" | "dispatched" | "delivered" | "cancelled";

type TOrderStatus =
  | "pending"
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "failed"
  | "cancelled";

type TOrderPaymentStatus = "unpaid" | "paid" | "refund_pending";

type TTransactionStatus = "VALID" | "FAILED" | "CANCELLED";

/* ===== Status badge lookup ===== */
type TStatusType = "batch" | "order" | "payment" | "transaction" | "role";

type TStatusItem = {
  id: number;
  title: string;
  slug: string;
  className: string;
};

/* ===== Static UI data ===== */
type TCropCategory = {
  id: number;
  title: TCropCategoryName;
  slug: string;
  details: string;
  icon: IconType;
};

type TStep = {
  id: number;
  title: string;
  details: string;
  icon: IconType;
};

type TTestimonial = {
  id: number;
  name: string;
  role: string;
  location: string;
  quote: string;
  image: string;
};

type TFaq = {
  id: number;
  question: string;
  answer: string;
};

/* Orders and payments as the buyer's API returns them */
type TBuyerOrder = TOrder & {
  tranId: string;
  batchTitle: string;
  image: string;
  harvestDate: string;
  cropName: string;
  farmName: string;
};

type TBuyerPayment = TPayment & {
  tranId: string;
  batchTitle: string;
  cropName: string;
};

type TStat = {
  id: number;
  label: string;
  value: string;
  hint?: string;
  icon: IconType;
};

type TChartPoint = {
  label: string;
  value: number;
};

/* ===== Collections ===== */

type TUser = {
  _id: string;
  name: string;
  email: string;
  image: string;
  role: TRole;
  phone: string;
  district: string;
  address: string;
  farmName?: string;
  isVerified?: boolean;
  createdAt: string;
};

type TBatch = {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: TBatchStatus;
  cropId: string;
  operatorId: string;
  createdAt: string;
};

/* A batch as the public API returns it, with crop and farm details */
type TPublicBatch = TBatch & {
  cropName: string;
  category: string;
  farmName: string;
  operatorName: string;
  operatorDistrict: string;
};

type TCrop = {
  _id: string;
  name: string;
  category: TCropCategoryName;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
  createdAt: string;
};

type TOrder = {
  _id: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: TOrderStatus;
  paymentStatus: TOrderPaymentStatus;
  batchId: string;
  buyerId: string;
  operatorId: string;
  createdAt: string;
};

type TPayment = {
  _id: string;
  orderId: string;
  batchId: string;
  buyerId: string;
  operatorId: string;
  stripeSessionId: string;
  paymentIntentId?: string; // set once the payment is paid
  amount: number; // whole taka
  currency: "BDT";
  status: TTransactionStatus;
  method?: string; // for example "card"
  cardBrand?: string; // for example "visa"
  createdAt: string;
};

export type {
  TBreadCrumbs,
  TPaginatedData,
  TPagination,
  TSelectOption,
  TNavLink,
  TSocialLink,
  TRole,
  TCropCategoryName,
  TBatchStatus,
  TOrderStatus,
  TOrderPaymentStatus,
  TTransactionStatus,
  TStatusType,
  TStatusItem,
  TCropCategory,
  TStep,
  TTestimonial,
  TFaq,
  TStat,
  TChartPoint,
  TUser,
  TCrop,
  TBatch,
  TPublicBatch,
  TOrder,
  TPayment,
  TBuyerOrder,
  TBuyerPayment,
};
