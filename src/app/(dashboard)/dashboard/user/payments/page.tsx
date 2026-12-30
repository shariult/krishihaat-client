import React from "react";
import Link from "next/link";
import { PiCreditCardBold } from "react-icons/pi";
import StatusBadge from "@/components/ui/common/StatusBadge";
import EmptyData from "@/components/ui/common/EmptyData";
import { listMyPaymentsAction } from "@/lib/orderActions";
import { formatDate, formatPrice } from "@/lib/utils";

async function UserPaymentsPage() {
  const res = await listMyPaymentsAction();
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const rows = res.data;

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">Payment history</h1>
        <p className="text-muted">
          Every payment attempt, whether it was valid, failed or cancelled.
        </p>
      </div>

      {rows.length > 0 ? (
        <>
          {/* Table: tablet and desktop */}
          <div className="hidden overflow-x-auto rounded-box border border-base-300 bg-base-50 md:block">
            <table className="table">
              <thead>
                <tr>
                  <th>Batch / crop</th>
                  <th>Amount</th>
                  <th>Transaction ID</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((payment) => (
                  <tr key={payment._id}>
                    <td>
                      <div className="min-w-60">
                        <p className="line-clamp-1 font-medium">
                          {payment.batchTitle}
                        </p>
                        <p className="text-sm text-muted">{payment.cropName}</p>
                      </div>
                    </td>
                    <td className="whitespace-nowrap font-medium">
                      {formatPrice(payment.amount)}
                    </td>
                    <td className="font-mono text-sm whitespace-nowrap">
                      {payment.tranId}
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

          {/* Cards: mobile */}
          <ul className="space-y-4 md:hidden">
            {rows.map((payment) => (
              <li
                key={payment._id}
                className="rounded-box border border-base-300 bg-base-50 p-4"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="line-clamp-2 font-semibold">
                      {payment.batchTitle}
                    </p>
                    <p className="text-sm text-muted">{payment.cropName}</p>
                  </div>
                  <StatusBadge type="transaction" status={payment.status} />
                </div>
                <dl className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-muted">Amount</dt>
                    <dd className="font-medium">
                      {formatPrice(payment.amount)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Method</dt>
                    <dd className="font-medium capitalize">
                      {payment.cardBrand ?? payment.method}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted">Transaction ID</dt>
                    <dd className="font-mono break-all">{payment.tranId}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted">Date</dt>
                    <dd className="font-medium">
                      {formatDate(payment.createdAt)}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-50 px-6 py-16 text-center">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
            <PiCreditCardBold className="text-3xl" />
          </span>
          <h2 className="heading-3 mb-2">No payments yet</h2>
          <p className="mb-6 max-w-[40ch] text-muted">
            Your payments will be listed here after your first pre-order.
          </p>
          <Link
            href="/batches"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Browse Harvests
          </Link>
        </div>
      )}
    </>
  );
}

export default UserPaymentsPage;
