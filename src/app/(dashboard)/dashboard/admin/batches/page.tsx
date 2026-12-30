import React from "react";
import Link from "next/link";
import Image from "next/image";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { batchStatusFilterOptions } from "@/data/appData";
import placeholder from "@/assets/img/placeholder.svg";
import EmptyData from "@/components/ui/common/EmptyData";
import { listAllBatchesAction } from "@/lib/adminActions";
import { formatDate, formatPrice } from "@/lib/utils";

type AdminBatchesPageProps = {
  searchParams: Promise<{ status?: string }>;
};

/* Read-only list. The status tabs are links: ?status=open */
async function AdminBatchesPage(props: AdminBatchesPageProps) {
  const { status = "" } = await props.searchParams;
  const res = await listAllBatchesAction(status);
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const list = res.data;

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">All batches</h1>
        <p className="text-muted">
          Every harvest batch on the platform. Operators manage their own.
        </p>
      </div>

      <div role="tablist" className="tabs tabs-border mb-6 overflow-x-auto">
        {batchStatusFilterOptions.map((item) => (
          <Link
            key={item.value}
            role="tab"
            href={
              item.value
                ? `/dashboard/admin/batches?status=${item.value}`
                : "/dashboard/admin/batches"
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
                <th>Batch</th>
                <th>Operator</th>
                <th>Crop</th>
                <th>Harvest date</th>
                <th>Sold / total</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.map((batch) => (
                <tr key={batch._id}>
                  <td>
                    <div className="flex min-w-60 items-center gap-3">
                      <Image
                        src={batch.image || placeholder}
                        alt={batch.title}
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-lg object-cover"
                      />
                      <span className="line-clamp-2 font-medium">
                        {batch.title}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="min-w-44">
                      <p className="font-medium">{batch.farmName}</p>
                      <p className="text-sm text-muted">{batch.operatorName}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap">{batch.cropName}</td>
                  <td className="whitespace-nowrap">
                    {formatDate(batch.harvestDate)}
                  </td>
                  <td className="whitespace-nowrap">
                    {(batch.totalKg - batch.availableKg).toLocaleString("en-IN")}{" "}
                    / {batch.totalKg.toLocaleString("en-IN")} kg
                  </td>
                  <td className="whitespace-nowrap">
                    {formatPrice(batch.pricePerKg)} /kg
                  </td>
                  <td>
                    <StatusBadge type="batch" status={batch.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyData message="No batches with this status." hideBtn />
      )}
    </>
  );
}

export default AdminBatchesPage;
