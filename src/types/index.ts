import { IconType } from "react-icons/lib";

type TBreadCrumbs = {
  id: number;
  label: string;
  slug?: string;
};

type TPaginatedData<T> = {
  data: T;
  perPage: number;
  page: number;
  total: number;
  lastPage: number;
  firstPageURL: string;
  lastPageURL: string;
  from: number;
  to: number;
  links: string[];
  path: string;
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

type TBatch = {
  _id: string;
  cropId: string;
  cropName: string;
  category: TCropCategoryName;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: TBatchStatus;
  operatorName: string;
  operatorEmail: string;
  farmName: string;
  createdAt: string;
};

type TOrder = {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  operatorEmail: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: TOrderStatus;
  paymentStatus: TOrderPaymentStatus;
  tranId: string;
  createdAt: string;
};

type TPayment = {
  _id: string;
  orderId: string;
  batchId: string;
  tranId: string;
  valId?: string;
  amount: number;
  currency: "BDT";
  status: TTransactionStatus;
  cardType: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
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
  TOrder,
  TPayment,
};
