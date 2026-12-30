import React from "react";
import Link from "next/link";
import { PiCoinsBold } from "react-icons/pi";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { transactionFilterOptions } from "@/data/appData";
import EmptyData from "@/components/ui/common/EmptyData";
import { listAllPaymentsAction } from "@/lib/adminActions";
import { formatDate, formatPrice } from "@/lib/utils";

type AdminTransactionsPageProps = {
  searchParams: Promise<{ status?: string }>;
};

/* The status tabs are links: ?status=VALID */
async function AdminTransactionsPage(props: AdminTransactionsPageProps) {
  const { status = "" } = await props.searchParams;
  const res = await listAllPaymentsAction(status);
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const { payments: list, totalRevenue } = res.data;

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">Transactions</h1>
        <p className="text-muted">Every payment record from Stripe.</p>
      </div>

      <div className="mb-8 flex items-center gap-4 rounded-box border border-base-300 bg-base-50 p-5 sm:max-w-sm">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
          <PiCoinsBold className="text-2xl" />
        </span>
        <div>
          <p className="text-sm text-muted">Total valid revenue</p>
          <p className="font-title text-3xl font-bold">
            {formatPrice(totalRevenue)}
          </p>
        </div>
      </div>

      <div role="tablist" className="tabs tabs-border mb-6 overflow-x-auto">
        {transactionFilterOptions.map((item) => (
          <Link
            key={item.value}
            role="tab"
            href={
              item.value
                ? `/dashboard/admin/transactions?status=${item.value}`
                : "/dashboard/admin/transactions"
            }
            className={`tab whitespace-nowrap ${status === item.value ? "tab-active font-semibold" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {list.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-50">
          <table className="table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Buyer</th>
                <th>Operator</th>
                <th>Crop</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {list.map((payment) => (
                <tr key={payment._id}>
                  <td className="font-mono text-sm whitespace-nowrap">
                    {payment.tranId}
                  </td>
                  <td className="whitespace-nowrap">
                    {payment.buyerName}
                  </td>
                  <td className="whitespace-nowrap">
                    {payment.operatorName}
                  </td>
                  <td className="whitespace-nowrap">{payment.cropName}</td>
                  <td className="font-medium whitespace-nowrap">
                    {formatPrice(payment.amount)}
                  </td>
                  <td className="capitalize">{payment.cardBrand ?? payment.method}</td>
                  <td>
                    <StatusBadge type="transaction" status={payment.status} />
                  </td>
                  <td className="whitespace-nowrap">
                    {formatDate(payment.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyData message="No transactions with this status." hideBtn />
      )}
    </>
  );
}

export default AdminTransactionsPage;
