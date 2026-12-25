/*
 * Static mock data for the design phase.
 * Image paths are local: put the files in /public/img/crops and /public/img/users.
 * Orders and payments are built from batches/users with two small builders,
 * so the totals and snapshot fields always stay consistent.
 */
import {
  TBatch,
  TChartPoint,
  TCrop,
  TOrder,
  TOrderPaymentStatus,
  TOrderStatus,
  TPayment,
  TStat,
  TTransactionStatus,
  TUser,
} from "@/types";
import {
  PiBasketBold,
  PiClipboardTextBold,
  PiCoinsBold,
  PiHourglassBold,
  PiPackageBold,
  PiPlantBold,
  PiScalesBold,
  PiShieldCheckBold,
  PiUsersBold,
} from "react-icons/pi";

/* ===== users ===== */
const users: TUser[] = [
  {
    _id: "user-01",
    name: "Tahmina Rahman",
    email: "tahmina@example.com",
    image: "/img/users/user-1.jpg",
    role: "user",
    phone: "01711000001",
    district: "Dhaka",
    address: "House 12, Road 5, Dhanmondi, Dhaka",
    createdAt: "2026-10-02",
  },
  {
    _id: "user-02",
    name: "Imran Chowdhury",
    email: "imran@example.com",
    image: "/img/users/user-3.jpg",
    role: "user",
    phone: "01711000002",
    district: "Chattogram",
    address: "Flat 4B, Agrabad C/A, Chattogram",
    createdAt: "2026-10-15",
  },
  {
    _id: "user-03",
    name: "Sadia Islam",
    email: "sadia@example.com",
    image: "/img/users/user-4.jpg",
    role: "user",
    phone: "01711000003",
    district: "Sylhet",
    address: "Zindabazar, Sylhet",
    createdAt: "2026-11-03",
  },
  {
    _id: "op-01",
    name: "Abdul Karim",
    email: "karim@example.com",
    image: "/img/users/user-2.jpg",
    role: "operator",
    phone: "01811000001",
    district: "Rajshahi",
    address: "Godagari Road, Rajshahi",
    farmName: "Barind Mango Growers",
    isVerified: true,
    createdAt: "2026-09-12",
  },
  {
    _id: "op-02",
    name: "Nasrin Akter",
    email: "nasrin@example.com",
    image: "/img/users/user-5.jpg",
    role: "operator",
    phone: "01811000002",
    district: "Dinajpur",
    address: "Birganj, Dinajpur",
    farmName: "Dinajpur Agro Collective",
    isVerified: true,
    createdAt: "2026-09-20",
  },
  {
    _id: "op-03",
    name: "Mizanur Rahman",
    email: "mizan@example.com",
    image: "/img/users/user-6.jpg",
    role: "operator",
    phone: "01811000003",
    district: "Khulna",
    address: "Batiaghata, Khulna",
    farmName: "Coastal Harvest Cooperative",
    isVerified: true,
    createdAt: "2026-10-01",
  },
  {
    _id: "op-04",
    name: "Shafiq Hossain",
    email: "shafiq@example.com",
    image: "/img/users/user-7.jpg",
    role: "operator",
    phone: "01811000004",
    district: "Munshiganj",
    address: "Sreenagar, Munshiganj",
    farmName: "Munshiganj Potato Growers",
    isVerified: false,
    createdAt: "2026-12-14",
  },
  {
    _id: "admin-01",
    name: "Platform Admin",
    email: "admin@example.com",
    image: "/img/users/user-8.jpg",
    role: "admin",
    phone: "01911000001",
    district: "Dhaka",
    address: "Gulshan 2, Dhaka",
    createdAt: "2026-08-01",
  },
];

/* Mock logged-in accounts, used by the navbar and dashboard shell */
const mockUser = users[0];
const mockOperator = users[3];
const mockUnverifiedOperator = users[6];
const mockAdmin = users[7];

/* Who the dashboard shell shows for now: mockUser, mockOperator or mockAdmin */
const dashboardUser: TUser = mockOperator;

/* ===== crops ===== */
const crops: TCrop[] = [
  {
    _id: "crop-01",
    name: "Himsagar Mango",
    category: "Fruit",
    image: "/img/crops/himsagar-mango.jpg",
    season: "May to June",
    description:
      "Smooth, fibre-free and sweet, the classic mango of Rajshahi and Chapainawabganj.",
    isActive: true,
    createdAt: "2026-08-10",
  },
  {
    _id: "crop-02",
    name: "Fazli Mango",
    category: "Fruit",
    image: "/img/crops/fazli-mango.jpg",
    season: "July to August",
    description: "Large, late-season mango that is firm and good for slicing.",
    isActive: true,
    createdAt: "2026-08-10",
  },
  {
    _id: "crop-03",
    name: "Bombai Lychee",
    category: "Fruit",
    image: "/img/crops/bombai-lychee.jpg",
    season: "May to June",
    description: "Juicy, small-seeded lychee grown in the orchards of Dinajpur.",
    isActive: true,
    createdAt: "2026-08-11",
  },
  {
    _id: "crop-04",
    name: "Chinigura Rice",
    category: "Rice & Grain",
    image: "/img/crops/chinigura-rice.jpg",
    season: "November to December",
    description: "Small-grain aromatic rice, the usual choice for polao and payesh.",
    isActive: true,
    createdAt: "2026-08-12",
  },
  {
    _id: "crop-05",
    name: "Katarivog Rice",
    category: "Rice & Grain",
    image: "/img/crops/katarivog-rice.jpg",
    season: "November to December",
    description: "Fragrant, slender-grain rice from the fields of Dinajpur.",
    isActive: true,
    createdAt: "2026-08-12",
  },
  {
    _id: "crop-06",
    name: "Sundarbans Honey",
    category: "Honey & Dairy",
    image: "/img/crops/sundarbans-honey.jpg",
    season: "April to May",
    description: "Wild honey collected by honey gatherers at the edge of the mangrove forest.",
    isActive: true,
    createdAt: "2026-08-13",
  },
  {
    _id: "crop-07",
    name: "Mustard Flower Honey",
    category: "Honey & Dairy",
    image: "/img/crops/mustard-honey.jpg",
    season: "January to February",
    description: "Light, creamy honey from beehives placed in blooming mustard fields.",
    isActive: true,
    createdAt: "2026-08-13",
  },
  {
    _id: "crop-08",
    name: "Padma Hilsa",
    category: "Fish",
    image: "/img/crops/padma-hilsa.jpg",
    season: "August to October",
    description: "River hilsa, cleaned and iced at the landing point.",
    isActive: true,
    createdAt: "2026-08-14",
  },
  {
    _id: "crop-09",
    name: "Golda Chingri",
    category: "Fish",
    image: "/img/crops/golda-chingri.jpg",
    season: "February to April",
    description: "Freshwater prawns from the farms of Bagerhat and Khulna.",
    isActive: true,
    createdAt: "2026-08-14",
  },
  {
    _id: "crop-10",
    name: "Winter Potato",
    category: "Vegetable",
    image: "/img/crops/winter-potato.jpg",
    season: "February to March",
    description: "Diamant and Cardinal potatoes that store well after harvest.",
    isActive: true,
    createdAt: "2026-08-15",
  },
  {
    _id: "crop-11",
    name: "Native Turmeric",
    category: "Spice",
    image: "/img/crops/native-turmeric.jpg",
    season: "December to January",
    description: "Deep-coloured whole turmeric, dried and ready to grind.",
    isActive: false,
    createdAt: "2026-08-15",
  },
];

/* ===== batches ===== */
const batches: TBatch[] = [
  {
    _id: "batch-01",
    cropId: "crop-01",
    cropName: "Himsagar Mango",
    category: "Fruit",
    title: "Rajshahi Himsagar Mango, early harvest",
    description:
      "Hand-picked from our 40-year-old orchards, ripened naturally and packed in ventilated 5 kg crates. No carbide, no formalin. We cut the fruit at the right maturity on the harvest date and ship the same day.",
    image: "/img/crops/himsagar-mango.jpg",
    district: "Chapainawabganj",
    harvestDate: "2027-06-10",
    totalKg: 2000,
    availableKg: 1380,
    pricePerKg: 120,
    minOrderKg: 5,
    deliveryCharge: 150,
    status: "open",
    operatorName: "Abdul Karim",
    operatorEmail: "karim@example.com",
    farmName: "Barind Mango Growers",
    createdAt: "2026-12-10",
  },
  {
    _id: "batch-02",
    cropId: "crop-01",
    cropName: "Himsagar Mango",
    category: "Fruit",
    title: "Carbon-free Himsagar, premium grade",
    description:
      "Larger fruit selected from the top of the tree, sorted by weight and wrapped individually. Best for gifting and for buyers who want even ripening.",
    image: "/img/crops/himsagar-mango.jpg",
    district: "Chapainawabganj",
    harvestDate: "2027-06-14",
    totalKg: 1200,
    availableKg: 850,
    pricePerKg: 145,
    minOrderKg: 10,
    deliveryCharge: 180,
    status: "open",
    operatorName: "Abdul Karim",
    operatorEmail: "karim@example.com",
    farmName: "Barind Mango Growers",
    createdAt: "2026-12-09",
  },
  {
    _id: "batch-03",
    cropId: "crop-01",
    cropName: "Himsagar Mango",
    category: "Fruit",
    title: "Himsagar family crates, 20 kg",
    description:
      "Family-size crates of mixed-size Himsagar, packed in straw and shipped together. This batch is fully booked.",
    image: "/img/crops/himsagar-mango.jpg",
    district: "Rajshahi",
    harvestDate: "2027-06-08",
    totalKg: 600,
    availableKg: 0,
    pricePerKg: 130,
    minOrderKg: 20,
    deliveryCharge: 200,
    status: "open",
    operatorName: "Abdul Karim",
    operatorEmail: "karim@example.com",
    farmName: "Barind Mango Growers",
    createdAt: "2026-12-05",
  },
  {
    _id: "batch-04",
    cropId: "crop-03",
    cropName: "Bombai Lychee",
    category: "Fruit",
    title: "Dinajpur Bombai lychee, orchard fresh",
    description:
      "Picked in the early morning with the stalk on to keep the skin fresh. Packed in bamboo baskets lined with leaves.",
    image: "/img/crops/bombai-lychee.jpg",
    district: "Dinajpur",
    harvestDate: "2027-05-28",
    totalKg: 1000,
    availableKg: 640,
    pricePerKg: 210,
    minOrderKg: 5,
    deliveryCharge: 120,
    status: "open",
    operatorName: "Nasrin Akter",
    operatorEmail: "nasrin@example.com",
    farmName: "Dinajpur Agro Collective",
    createdAt: "2026-12-08",
  },
  {
    _id: "batch-05",
    cropId: "crop-04",
    cropName: "Chinigura Rice",
    category: "Rice & Grain",
    title: "New aman Chinigura, stone-milled",
    description:
      "Aman season Chinigura, dried on clean mats and milled in small lots to keep the aroma. Packed in 5 kg food-grade bags.",
    image: "/img/crops/chinigura-rice.jpg",
    district: "Dinajpur",
    harvestDate: "2026-12-05",
    totalKg: 1500,
    availableKg: 400,
    pricePerKg: 95,
    minOrderKg: 10,
    deliveryCharge: 100,
    status: "dispatched",
    operatorName: "Nasrin Akter",
    operatorEmail: "nasrin@example.com",
    farmName: "Dinajpur Agro Collective",
    createdAt: "2026-11-02",
  },
  {
    _id: "batch-06",
    cropId: "crop-05",
    cropName: "Katarivog Rice",
    category: "Rice & Grain",
    title: "Katarivog rice, hand-selected grain",
    description:
      "Long, slender Katarivog grain sorted by hand to remove broken pieces. Packed in 10 kg sacks.",
    image: "/img/crops/katarivog-rice.jpg",
    district: "Dinajpur",
    harvestDate: "2026-11-18",
    totalKg: 2000,
    availableKg: 300,
    pricePerKg: 88,
    minOrderKg: 10,
    deliveryCharge: 100,
    status: "delivered",
    operatorName: "Nasrin Akter",
    operatorEmail: "nasrin@example.com",
    farmName: "Dinajpur Agro Collective",
    createdAt: "2026-10-05",
  },
  {
    _id: "batch-07",
    cropId: "crop-06",
    cropName: "Sundarbans Honey",
    category: "Honey & Dairy",
    title: "Wild Sundarbans honey, season harvest",
    description:
      "Collected by licensed honey gatherers, strained once and bottled without heating. Sold in 1 kg glass jars.",
    image: "/img/crops/sundarbans-honey.jpg",
    district: "Satkhira",
    harvestDate: "2027-04-20",
    totalKg: 400,
    availableKg: 255,
    pricePerKg: 850,
    minOrderKg: 2,
    deliveryCharge: 120,
    status: "open",
    operatorName: "Mizanur Rahman",
    operatorEmail: "mizan@example.com",
    farmName: "Coastal Harvest Cooperative",
    createdAt: "2026-12-07",
  },
  {
    _id: "batch-08",
    cropId: "crop-07",
    cropName: "Mustard Flower Honey",
    category: "Honey & Dairy",
    title: "Mustard flower honey, raw and creamy",
    description:
      "Taken from hives placed in mustard fields. It sets creamy in cool weather, which is natural for raw honey.",
    image: "/img/crops/mustard-honey.jpg",
    district: "Dinajpur",
    harvestDate: "2027-02-15",
    totalKg: 500,
    availableKg: 310,
    pricePerKg: 480,
    minOrderKg: 2,
    deliveryCharge: 100,
    status: "open",
    operatorName: "Nasrin Akter",
    operatorEmail: "nasrin@example.com",
    farmName: "Dinajpur Agro Collective",
    createdAt: "2026-12-06",
  },
  {
    _id: "batch-09",
    cropId: "crop-09",
    cropName: "Golda Chingri",
    category: "Fish",
    title: "Bagerhat golda chingri, iced on harvest",
    description:
      "Large freshwater prawns, graded and packed in ice within two hours of harvest. Delivered in insulated boxes.",
    image: "/img/crops/golda-chingri.jpg",
    district: "Bagerhat",
    harvestDate: "2027-03-12",
    totalKg: 800,
    availableKg: 520,
    pricePerKg: 1250,
    minOrderKg: 3,
    deliveryCharge: 250,
    status: "open",
    operatorName: "Mizanur Rahman",
    operatorEmail: "mizan@example.com",
    farmName: "Coastal Harvest Cooperative",
    createdAt: "2026-12-04",
  },
  {
    _id: "batch-10",
    cropId: "crop-08",
    cropName: "Padma Hilsa",
    category: "Fish",
    title: "Padma hilsa, 1 kg and above",
    description:
      "Whole river hilsa of 1 kg and above, cleaned and iced at the landing point. Delivered in insulated boxes.",
    image: "/img/crops/padma-hilsa.jpg",
    district: "Chandpur",
    harvestDate: "2027-09-18",
    totalKg: 1500,
    availableKg: 1500,
    pricePerKg: 1800,
    minOrderKg: 2,
    deliveryCharge: 300,
    status: "open",
    operatorName: "Mizanur Rahman",
    operatorEmail: "mizan@example.com",
    farmName: "Coastal Harvest Cooperative",
    createdAt: "2026-12-03",
  },
  {
    _id: "batch-11",
    cropId: "crop-10",
    cropName: "Winter Potato",
    category: "Vegetable",
    title: "Dinajpur Diamant potato, 25 kg sacks",
    description:
      "Cold-stored Diamant potatoes, cured after harvest so they keep well for months. Sold in 25 kg sacks.",
    image: "/img/crops/winter-potato.jpg",
    district: "Dinajpur",
    harvestDate: "2027-02-25",
    totalKg: 5000,
    availableKg: 3600,
    pricePerKg: 32,
    minOrderKg: 25,
    deliveryCharge: 150,
    status: "open",
    operatorName: "Nasrin Akter",
    operatorEmail: "nasrin@example.com",
    farmName: "Dinajpur Agro Collective",
    createdAt: "2026-12-02",
  },
  {
    _id: "batch-12",
    cropId: "crop-01",
    cropName: "Himsagar Mango",
    category: "Fruit",
    title: "Himsagar, first picking (cancelled after flood)",
    description:
      "This batch was cancelled after floodwater damaged the orchard before harvest. Paid orders are marked refund pending.",
    image: "/img/crops/himsagar-mango.jpg",
    district: "Rajshahi",
    harvestDate: "2026-06-12",
    totalKg: 1000,
    availableKg: 640,
    pricePerKg: 120,
    minOrderKg: 5,
    deliveryCharge: 150,
    status: "cancelled",
    operatorName: "Abdul Karim",
    operatorEmail: "karim@example.com",
    farmName: "Barind Mango Growers",
    createdAt: "2026-05-01",
  },
  {
    _id: "batch-13",
    cropId: "crop-02",
    cropName: "Fazli Mango",
    category: "Fruit",
    title: "Fazli mango, late-season harvest",
    description:
      "Big, firm Fazli mangoes picked after the Himsagar season ends. Good for slicing and for pickles.",
    image: "/img/crops/fazli-mango.jpg",
    district: "Rajshahi",
    harvestDate: "2027-07-05",
    totalKg: 1800,
    availableKg: 1800,
    pricePerKg: 95,
    minOrderKg: 10,
    deliveryCharge: 150,
    status: "open",
    operatorName: "Abdul Karim",
    operatorEmail: "karim@example.com",
    farmName: "Barind Mango Growers",
    createdAt: "2026-12-11",
  },
];

/* Open batches, newest first (the /batches page) */
const openBatches: TBatch[] = batches
  .filter((batch) => batch.status === "open")
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

/* Latest 6 open batches that still have kg left (the home page) */
const homeBatches: TBatch[] = openBatches
  .filter((batch) => batch.availableKg > 0)
  .slice(0, 6);

/* ===== orders ===== */
type TOrderSeed = {
  id: string;
  batchId: string;
  buyer: TUser;
  qty: number;
  status: TOrderStatus;
  paymentStatus: TOrderPaymentStatus;
  tranId: string;
  createdAt: string;
};

function buildOrder(seed: TOrderSeed): TOrder {
  const batch = batches.find((item) => item._id === seed.batchId) as TBatch;
  return {
    _id: seed.id,
    batchId: batch._id,
    batchTitle: batch.title,
    cropName: batch.cropName,
    image: batch.image,
    harvestDate: batch.harvestDate,
    operatorEmail: batch.operatorEmail,
    farmName: batch.farmName,
    buyerName: seed.buyer.name,
    buyerEmail: seed.buyer.email,
    buyerPhone: seed.buyer.phone,
    deliveryAddress: seed.buyer.address,
    deliveryDistrict: seed.buyer.district,
    quantityKg: seed.qty,
    pricePerKg: batch.pricePerKg,
    deliveryCharge: batch.deliveryCharge,
    totalAmount: seed.qty * batch.pricePerKg + batch.deliveryCharge,
    status: seed.status,
    paymentStatus: seed.paymentStatus,
    tranId: seed.tranId,
    createdAt: seed.createdAt,
  };
}

const [tahmina, imran, sadia] = users;

const orderSeeds: TOrderSeed[] = [
  { id: "order-01", batchId: "batch-01", buyer: tahmina, qty: 10, status: "confirmed", paymentStatus: "paid", tranId: "KH-261212-A1B2C3", createdAt: "2026-12-12" },
  { id: "order-02", batchId: "batch-04", buyer: tahmina, qty: 8, status: "confirmed", paymentStatus: "paid", tranId: "KH-261213-D4E5F6", createdAt: "2026-12-13" },
  { id: "order-03", batchId: "batch-05", buyer: tahmina, qty: 20, status: "dispatched", paymentStatus: "paid", tranId: "KH-261110-G7H8I9", createdAt: "2026-11-10" },
  { id: "order-04", batchId: "batch-06", buyer: tahmina, qty: 15, status: "delivered", paymentStatus: "paid", tranId: "KH-261022-J1K2L3", createdAt: "2026-10-22" },
  { id: "order-05", batchId: "batch-09", buyer: tahmina, qty: 4, status: "failed", paymentStatus: "unpaid", tranId: "KH-261214-M4N5O6", createdAt: "2026-12-14" },
  { id: "order-06", batchId: "batch-12", buyer: tahmina, qty: 12, status: "cancelled", paymentStatus: "refund_pending", tranId: "KH-260510-P7Q8R9", createdAt: "2026-05-10" },
  { id: "order-07", batchId: "batch-08", buyer: tahmina, qty: 3, status: "cancelled", paymentStatus: "unpaid", tranId: "KH-261215-S1T2U3", createdAt: "2026-12-15" },
  { id: "order-08", batchId: "batch-01", buyer: imran, qty: 25, status: "confirmed", paymentStatus: "paid", tranId: "KH-261211-V4W5X6", createdAt: "2026-12-11" },
  { id: "order-09", batchId: "batch-07", buyer: imran, qty: 2, status: "confirmed", paymentStatus: "paid", tranId: "KH-261209-Y7Z8A1", createdAt: "2026-12-09" },
  { id: "order-10", batchId: "batch-12", buyer: imran, qty: 8, status: "cancelled", paymentStatus: "refund_pending", tranId: "KH-260512-B2C3D4", createdAt: "2026-05-12" },
  { id: "order-11", batchId: "batch-01", buyer: sadia, qty: 50, status: "confirmed", paymentStatus: "paid", tranId: "KH-261210-E5F6G7", createdAt: "2026-12-10" },
  { id: "order-12", batchId: "batch-02", buyer: sadia, qty: 10, status: "confirmed", paymentStatus: "paid", tranId: "KH-261212-H8I9J1", createdAt: "2026-12-12" },
  { id: "order-13", batchId: "batch-03", buyer: sadia, qty: 20, status: "confirmed", paymentStatus: "paid", tranId: "KH-261208-K2L3M4", createdAt: "2026-12-08" },
];

const orders: TOrder[] = orderSeeds.map(buildOrder);

/* Orders of the logged-in buyer, and the buyer list of one batch */
const myOrders: TOrder[] = orders.filter(
  (order) => order.buyerEmail === mockUser.email,
);
const batchOrders: TOrder[] = orders.filter(
  (order) => order.batchId === "batch-01",
);

/* Batches of the sample operator (Abdul Karim) */
const operatorBatches: TBatch[] = batches.filter(
  (batch) => batch.operatorEmail === mockOperator.email,
);

/* ===== payments ===== */
type TPaymentSeed = {
  id: string;
  orderId: string;
  status: TTransactionStatus;
  cardType: string;
  createdAt: string;
};

function buildPayment(seed: TPaymentSeed): TPayment {
  const order = orders.find((item) => item._id === seed.orderId) as TOrder;
  return {
    _id: seed.id,
    orderId: order._id,
    batchId: order.batchId,
    tranId: order.tranId,
    valId: seed.status === "VALID" ? `2612${seed.id.slice(-2)}0912345abcde` : undefined,
    amount: order.totalAmount,
    currency: "BDT",
    status: seed.status,
    cardType: seed.cardType,
    buyerEmail: order.buyerEmail,
    operatorEmail: order.operatorEmail,
    cropName: order.cropName,
    createdAt: seed.createdAt,
  };
}

const paymentSeeds: TPaymentSeed[] = [
  { id: "pay-01", orderId: "order-01", status: "VALID", cardType: "bKash", createdAt: "2026-12-12" },
  { id: "pay-02", orderId: "order-02", status: "VALID", cardType: "Nagad", createdAt: "2026-12-13" },
  { id: "pay-03", orderId: "order-03", status: "VALID", cardType: "VISA", createdAt: "2026-11-10" },
  { id: "pay-04", orderId: "order-04", status: "VALID", cardType: "bKash", createdAt: "2026-10-22" },
  { id: "pay-05", orderId: "order-05", status: "FAILED", cardType: "VISA", createdAt: "2026-12-14" },
  { id: "pay-06", orderId: "order-06", status: "VALID", cardType: "bKash", createdAt: "2026-05-10" },
  { id: "pay-07", orderId: "order-07", status: "CANCELLED", cardType: "Nagad", createdAt: "2026-12-15" },
  { id: "pay-08", orderId: "order-08", status: "VALID", cardType: "Rocket", createdAt: "2026-12-11" },
  { id: "pay-09", orderId: "order-09", status: "VALID", cardType: "MasterCard", createdAt: "2026-12-09" },
  { id: "pay-10", orderId: "order-10", status: "VALID", cardType: "bKash", createdAt: "2026-05-12" },
  { id: "pay-11", orderId: "order-11", status: "VALID", cardType: "Nagad", createdAt: "2026-12-10" },
  { id: "pay-12", orderId: "order-12", status: "VALID", cardType: "bKash", createdAt: "2026-12-12" },
  { id: "pay-13", orderId: "order-13", status: "VALID", cardType: "VISA", createdAt: "2026-12-08" },
];

const payments: TPayment[] = paymentSeeds.map(buildPayment);

const myPayments: TPayment[] = payments.filter(
  (payment) => payment.buyerEmail === mockUser.email,
);

/* ===== dashboard stat cards ===== */
const userStats: TStat[] = [
  { id: 1, label: "Total Orders", value: "7", hint: "All pre-orders you started", icon: PiClipboardTextBold },
  { id: 2, label: "Active Orders", value: "3", hint: "Confirmed and dispatched", icon: PiPackageBold },
  { id: 3, label: "Total Kg Purchased", value: "53 kg", hint: "Across paid orders", icon: PiScalesBold },
  { id: 4, label: "Total Spent", value: "৳6,570", hint: "Valid payments only", icon: PiCoinsBold },
];

const operatorStats: TStat[] = [
  { id: 1, label: "Total Batches", value: "5", hint: "Created by you", icon: PiBasketBold },
  { id: 2, label: "Open Batches", value: "4", hint: "Accepting pre-orders", icon: PiPlantBold },
  { id: 3, label: "Total Kg Sold", value: "1,930 kg", hint: "Validated payments", icon: PiScalesBold },
  { id: 4, label: "Total Revenue", value: "৳2,41,500", hint: "Sum of valid payments", icon: PiCoinsBold },
];

const operatorBatchSummary: TStat[] = [
  { id: 1, label: "Total Orders", value: "3", icon: PiClipboardTextBold },
  { id: 2, label: "Kg Sold", value: "85 kg", icon: PiScalesBold },
  { id: 3, label: "Kg Left", value: "1,380 kg", icon: PiBasketBold },
  { id: 4, label: "Revenue", value: "৳10,650", icon: PiCoinsBold },
];

const adminStats: TStat[] = [
  { id: 1, label: "Total Users", value: "128", hint: "Buyers, operators and admins", icon: PiUsersBold },
  { id: 2, label: "Total Operators", value: "14", hint: "3 waiting for verification", icon: PiShieldCheckBold },
  { id: 3, label: "Total Batches", value: "36", hint: "All statuses", icon: PiBasketBold },
  { id: 4, label: "Total Revenue", value: "৳18,42,300", hint: "Valid payments", icon: PiCoinsBold },
];

const pendingVerificationStat: TStat = {
  id: 1,
  label: "Waiting for verification",
  value: "3",
  icon: PiHourglassBold,
};

/* ===== admin chart: revenue by crop category (BDT) ===== */
const revenueByCategory: TChartPoint[] = [
  { label: "Fruit", value: 742000 },
  { label: "Rice & Grain", value: 318500 },
  { label: "Honey & Dairy", value: 276000 },
  { label: "Fish", value: 412300 },
  { label: "Vegetable", value: 63500 },
  { label: "Spice", value: 30000 },
];

export {
  users,
  mockUser,
  mockOperator,
  mockUnverifiedOperator,
  mockAdmin,
  dashboardUser,
  crops,
  batches,
  openBatches,
  homeBatches,
  orders,
  myOrders,
  batchOrders,
  operatorBatches,
  payments,
  myPayments,
  userStats,
  operatorStats,
  operatorBatchSummary,
  adminStats,
  pendingVerificationStat,
  revenueByCategory,
};
