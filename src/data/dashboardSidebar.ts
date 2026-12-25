import { IconType } from "react-icons";
import {
  PiBasketBold,
  PiClipboardTextBold,
  PiCreditCardBold,
  PiPlantBold,
  PiPlusBold,
  PiSquaresFourBold,
  PiUsersBold,
} from "react-icons/pi";

type TSideLink = {
  id: number;
  href: string;
  label: string;
  icon: IconType;
};

type TSidebar = {
  role: string;
  links: TSideLink[];
};

const userSidebarConfig: TSidebar = {
  role: "user",
  links: [
    {
      id: 1,
      href: "/dashboard/user",
      label: "Overview",
      icon: PiSquaresFourBold,
    },
    {
      id: 2,
      href: "/dashboard/user/orders",
      label: "My Orders",
      icon: PiClipboardTextBold,
    },
    {
      id: 3,
      href: "/dashboard/user/payments",
      label: "Payment History",
      icon: PiCreditCardBold,
    },
  ],
};

const operatorSidebarConfig: TSidebar = {
  role: "operator",
  links: [
    {
      id: 1,
      href: "/dashboard/operator",
      label: "Overview",
      icon: PiSquaresFourBold,
    },
    {
      id: 2,
      href: "/dashboard/operator/add-batch",
      label: "Add Batch",
      icon: PiPlusBold,
    },
    {
      id: 3,
      href: "/dashboard/operator/my-batches",
      label: "My Batches",
      icon: PiBasketBold,
    },
  ],
};

const adminSidebarConfig: TSidebar = {
  role: "admin",
  links: [
    {
      id: 1,
      href: "/dashboard/admin",
      label: "Overview",
      icon: PiSquaresFourBold,
    },
    {
      id: 2,
      href: "/dashboard/admin/crops",
      label: "Manage Crops",
      icon: PiPlantBold,
    },
    {
      id: 3,
      href: "/dashboard/admin/users",
      label: "Manage Users",
      icon: PiUsersBold,
    },
    {
      id: 4,
      href: "/dashboard/admin/batches",
      label: "All Batches",
      icon: PiBasketBold,
    },
    {
      id: 5,
      href: "/dashboard/admin/transactions",
      label: "Transactions",
      icon: PiCreditCardBold,
    },
  ],
};

export {
  userSidebarConfig,
  operatorSidebarConfig,
  adminSidebarConfig,
  type TSidebar,
  type TSideLink,
};
