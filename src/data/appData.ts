import {
  TCropCategory,
  TFaq,
  TNavLink,
  TSelectOption,
  TSocialLink,
  TStatusItem,
  TStatusType,
  TStep,
  TTestimonial,
} from "@/types";
import {
  PiAppleLogoBold,
  PiBasketBold,
  PiCalendarCheckBold,
  PiCarrotBold,
  PiDropBold,
  PiFacebookLogo,
  PiFishBold,
  PiGrainsBold,
  PiHandCoinsBold,
  PiInstagramLogo,
  PiMapPinBold,
  PiPepperBold,
  PiSealCheckBold,
  PiShieldCheckBold,
  PiTruckBold,
  PiXLogo,
  PiYoutubeLogo,
} from "react-icons/pi";

/* ===== Site info ===== */
const siteInfo = {
  name: "KrishiHaat",
  tagline: "Pre-order the harvest, straight from the farmer.",
  email: "hello@krishihaat.com",
  phone: "+880 1700-000000",
  address: "Station Road, Rajshahi Sadar, Rajshahi 6000, Bangladesh",
  copyrightYear: 2026,
};

/* ===== Navigation ===== */
const navLinks: TNavLink[] = [
  { id: 1, label: "Home", href: "/" },
  { id: 2, label: "Harvest Batches", href: "/batches" },
  { id: 3, label: "AI Assistant", href: "/ai-assistant" },
  { id: 4, label: "About", href: "/about" },
];

const footerQuickLinks: TNavLink[] = [
  { id: 1, label: "Home", href: "/" },
  { id: 2, label: "Harvest Batches", href: "/batches" },
  { id: 3, label: "AI Assistant", href: "/ai-assistant" },
  { id: 4, label: "How it works", href: "/about" },
  { id: 5, label: "Sell your harvest", href: "/signup" },
];

const socialLinks: TSocialLink[] = [
  { id: 1, label: "X", href: "#", icon: PiXLogo },
  { id: 2, label: "Facebook", href: "#", icon: PiFacebookLogo },
  { id: 3, label: "Instagram", href: "#", icon: PiInstagramLogo },
  { id: 4, label: "YouTube", href: "#", icon: PiYoutubeLogo },
];

/* ===== Crop categories (match the crops.category enum) ===== */
const cropCategories: TCropCategory[] = [
  {
    id: 1,
    title: "Fruit",
    slug: "fruit",
    details:
      "Himsagar and Fazli mangoes, Bombai lychee and more, picked at peak.",
    icon: PiAppleLogoBold,
  },
  {
    id: 2,
    title: "Vegetable",
    slug: "vegetable",
    details: "Winter potatoes and seasonal vegetables from field to doorstep.",
    icon: PiCarrotBold,
  },
  {
    id: 3,
    title: "Rice & Grain",
    slug: "rice-and-grain",
    details:
      "Chinigura, Katarivog and other aromatic rice, milled after harvest.",
    icon: PiGrainsBold,
  },
  {
    id: 4,
    title: "Fish",
    slug: "fish",
    details: "Padma hilsa and golda chingri from river and delta fishers.",
    icon: PiFishBold,
  },
  {
    id: 5,
    title: "Honey & Dairy",
    slug: "honey-and-dairy",
    details: "Sundarbans and mustard-flower honey, collected by the season.",
    icon: PiDropBold,
  },
  {
    id: 6,
    title: "Spice",
    slug: "spice",
    details: "Turmeric, chilli and other whole spices from local growers.",
    icon: PiPepperBold,
  },
];

/* ===== 64 districts of Bangladesh ===== */
const districts: string[] = [
  "Bagerhat",
  "Bandarban",
  "Barguna",
  "Barishal",
  "Bhola",
  "Bogura",
  "Brahmanbaria",
  "Chandpur",
  "Chapainawabganj",
  "Chattogram",
  "Chuadanga",
  "Cox's Bazar",
  "Cumilla",
  "Dhaka",
  "Dinajpur",
  "Faridpur",
  "Feni",
  "Gaibandha",
  "Gazipur",
  "Gopalganj",
  "Habiganj",
  "Jamalpur",
  "Jashore",
  "Jhalokati",
  "Jhenaidah",
  "Joypurhat",
  "Khagrachhari",
  "Khulna",
  "Kishoreganj",
  "Kurigram",
  "Kushtia",
  "Lakshmipur",
  "Lalmonirhat",
  "Madaripur",
  "Magura",
  "Manikganj",
  "Meherpur",
  "Moulvibazar",
  "Munshiganj",
  "Mymensingh",
  "Naogaon",
  "Narail",
  "Narayanganj",
  "Narsingdi",
  "Natore",
  "Netrokona",
  "Nilphamari",
  "Noakhali",
  "Pabna",
  "Panchagarh",
  "Patuakhali",
  "Pirojpur",
  "Rajbari",
  "Rajshahi",
  "Rangamati",
  "Rangpur",
  "Satkhira",
  "Shariatpur",
  "Sherpur",
  "Sirajganj",
  "Sunamganj",
  "Sylhet",
  "Tangail",
  "Thakurgaon",
];

/* ===== Home / About content ===== */
const howItWorksSteps: TStep[] = [
  {
    id: 1,
    title: "Choose a harvest",
    details:
      "Browse open batches from verified farmer groups. Each one shows the crop, district, harvest date and price per kg.",
    icon: PiBasketBold,
  },
  {
    id: 2,
    title: "Pre-order in kg",
    details:
      "Pick how many kilograms you want. The total, including delivery, is shown before you pay.",
    icon: PiCalendarCheckBold,
  },
  {
    id: 3,
    title: "Pay securely",
    details:
      "Pay online with bKash, Nagad or card through SSLCommerz. Your order is confirmed once the payment is verified.",
    icon: PiHandCoinsBold,
  },
  {
    id: 4,
    title: "Get it delivered after harvest",
    details:
      "The farmer picks, packs and dispatches on the harvest date. Track the status from your dashboard.",
    icon: PiTruckBold,
  },
];

const trustPoints: TStep[] = [
  {
    id: 1,
    title: "Verified farmer groups",
    details:
      "Every operator is checked by our admin team before they can list a single batch.",
    icon: PiSealCheckBold,
  },
  {
    id: 2,
    title: "Fair price, no middlemen",
    details:
      "Your money goes to the farmer group instead of three or four traders in between.",
    icon: PiHandCoinsBold,
  },
  {
    id: 3,
    title: "Know where it grew",
    details:
      "Each batch names the district, the farm and the harvest date, so you can trace what you buy.",
    icon: PiMapPinBold,
  },
  {
    id: 4,
    title: "Refund if the harvest fails",
    details:
      "If a flood or storm cancels a batch, paid orders move to refund pending automatically.",
    icon: PiShieldCheckBold,
  },
];

const testimonials: TTestimonial[] = [
  {
    id: 1,
    name: "Tahmina Rahman",
    role: "Buyer",
    location: "Dhaka",
    quote:
      "I ordered 10 kg of Himsagar in December and it reached my flat the day after harvest. The smell alone was worth the wait.",
    image: "/img/users/user-1.jpg",
  },
  {
    id: 2,
    name: "Abdul Karim",
    role: "Operator, Barind Mango Growers",
    location: "Rajshahi",
    quote:
      "We now know how many kilograms are sold before the first mango is picked. That changed how we plan labour and packing.",
    image: "/img/users/user-2.jpg",
  },
  {
    id: 3,
    name: "Imran Chowdhury",
    role: "Buyer",
    location: "Chattogram",
    quote:
      "Honey from the Sundarbans used to be hard to trust. Here I can see the collector, the district and the date.",
    image: "/img/users/user-3.jpg",
  },
];

const faqs: TFaq[] = [
  {
    id: 1,
    question: "When do I pay for a pre-order?",
    answer:
      "You pay the full amount when you place the order. The batch is reserved for you after the payment is verified.",
  },
  {
    id: 2,
    question: "What happens if the harvest fails?",
    answer:
      "The operator can cancel the batch. All paid orders are marked refund pending and the farmer group arranges the refund.",
  },
  {
    id: 3,
    question: "Is there a minimum order?",
    answer:
      "Yes. Each batch sets its own minimum in kg. You can only order a whole number of kilograms.",
  },
  {
    id: 4,
    question: "How do I become an operator?",
    answer:
      "Signup with the Operator account type and add your farm or group name. You can start posting batches once an admin verifies you.",
  },
  {
    id: 5,
    question: "Which payment methods can I use?",
    answer:
      "Payments run through SSLCommerz, so bKash, Nagad, Rocket and major cards are supported.",
  },
];

/* ===== Filters and form options ===== */
const batchSortOptions: TSelectOption[] = [
  { value: "", label: "Newest first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "harvest-soonest", label: "Harvest Date: Soonest" },
];

const accountTypeOptions: TSelectOption[] = [
  { value: "user", label: "User (Buyer)" },
  { value: "operator", label: "Operator (Farmer group)" },
];

const orderFilterOptions: TSelectOption[] = [
  { value: "", label: "All" },
  { value: "confirmed", label: "Confirmed" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
  { value: "failed", label: "Failed" },
];

const roleFilterOptions: TSelectOption[] = [
  { value: "", label: "All roles" },
  { value: "user", label: "User" },
  { value: "operator", label: "Operator" },
  { value: "admin", label: "Admin" },
];

const batchStatusFilterOptions: TSelectOption[] = [
  { value: "", label: "All statuses" },
  { value: "open", label: "Open" },
  { value: "dispatched", label: "Dispatched" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

const transactionFilterOptions: TSelectOption[] = [
  { value: "", label: "All statuses" },
  { value: "VALID", label: "Valid" },
  { value: "FAILED", label: "Failed" },
  { value: "CANCELLED", label: "Cancelled" },
];

/* ===== Status badges (same colours in every dashboard) ===== */
const batchStatusData: TStatusItem[] = [
  { id: 1, title: "Open", slug: "open", className: "badge-success" },
  { id: 2, title: "Dispatched", slug: "dispatched", className: "badge-info" },
  { id: 3, title: "Delivered", slug: "delivered", className: "badge-accent" },
  { id: 4, title: "Cancelled", slug: "cancelled", className: "badge-error" },
  { id: 5, title: "Sold Out", slug: "sold-out", className: "badge-neutral" },
];

const orderStatusData: TStatusItem[] = [
  { id: 1, title: "Pending", slug: "pending", className: "badge-warning" },
  { id: 2, title: "Confirmed", slug: "confirmed", className: "badge-success" },
  { id: 3, title: "Dispatched", slug: "dispatched", className: "badge-info" },
  { id: 4, title: "Delivered", slug: "delivered", className: "badge-accent" },
  { id: 5, title: "Failed", slug: "failed", className: "badge-neutral" },
  { id: 6, title: "Cancelled", slug: "cancelled", className: "badge-error" },
];

const paymentStatusData: TStatusItem[] = [
  { id: 1, title: "Unpaid", slug: "unpaid", className: "badge-warning" },
  { id: 2, title: "Paid", slug: "paid", className: "badge-success" },
  {
    id: 3,
    title: "Refund Pending",
    slug: "refund_pending",
    className: "badge-secondary",
  },
];

const transactionStatusData: TStatusItem[] = [
  { id: 1, title: "VALID", slug: "VALID", className: "badge-success" },
  { id: 2, title: "FAILED", slug: "FAILED", className: "badge-error" },
  { id: 3, title: "CANCELLED", slug: "CANCELLED", className: "badge-neutral" },
];

const roleBadgeData: TStatusItem[] = [
  { id: 1, title: "User", slug: "user", className: "badge-accent" },
  { id: 2, title: "Operator", slug: "operator", className: "badge-secondary" },
  { id: 3, title: "Admin", slug: "admin", className: "badge-primary" },
];

const statusData: Record<TStatusType, TStatusItem[]> = {
  batch: batchStatusData,
  order: orderStatusData,
  payment: paymentStatusData,
  transaction: transactionStatusData,
  role: roleBadgeData,
};

export {
  siteInfo,
  navLinks,
  footerQuickLinks,
  socialLinks,
  cropCategories,
  districts,
  howItWorksSteps,
  trustPoints,
  testimonials,
  faqs,
  batchSortOptions,
  accountTypeOptions,
  orderFilterOptions,
  roleFilterOptions,
  batchStatusFilterOptions,
  transactionFilterOptions,
  batchStatusData,
  orderStatusData,
  paymentStatusData,
  transactionStatusData,
  roleBadgeData,
  statusData,
};
