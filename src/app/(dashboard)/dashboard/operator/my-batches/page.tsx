import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PiBasketBold } from "react-icons/pi";
import placeholder from "@/assets/img/placeholder.svg";
import EmptyData from "@/components/ui/common/EmptyData";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { listOperatorBatchesAction } from "@/lib/batchActions";
import { formatDate, formatPrice } from "@/lib/utils";
import BatchActions from "./_components/BatchActions";

async function MyBatchesPage() {
  const res = await listOperatorBatchesAction();
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const operatorBatches = res.data;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="heading-2">My batches</h1>
          <p className="text-muted">
            Edit, update the status of, or cancel your harvest batches.
          </p>
        </div>
        <Link
          href="/dashboard/operator/add-batch"
          className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
        >
          Add Batch
        </Link>
      </div>

      {operatorBatches.length > 0 ? (
        <div className="overflow-x-auto rounded-box border border-base-300 bg-base-50">
          <table className="table">
            <thead>
              <tr>
                <th>Batch</th>
                <th>Crop</th>
                <th>Harvest date</th>
                <th>Sold / total</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {operatorBatches.map((batch) => {
                const soldKg = batch.totalKg - batch.availableKg;

                return (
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
                    <td className="whitespace-nowrap">{batch.cropId?.name}</td>
                    <td className="whitespace-nowrap">
                      {formatDate(batch.harvestDate)}
                    </td>
                    <td className="whitespace-nowrap">
                      {soldKg.toLocaleString("en-IN")} /{" "}
                      {batch.totalKg.toLocaleString("en-IN")} kg
                    </td>
                    <td className="whitespace-nowrap">
                      {formatPrice(batch.pricePerKg)} /kg
                    </td>
                    <td>
                      <StatusBadge type="batch" status={batch.status} />
                    </td>
                    <td>
                      <BatchActions batch={batch} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-50 px-6 py-16 text-center">
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
            <PiBasketBold className="text-3xl" />
          </span>
          <h2 className="heading-3 mb-2">No batches yet</h2>
          <p className="mb-6 max-w-[40ch] text-muted">
            Create your first harvest batch and start taking pre-orders.
          </p>
          <Link
            href="/dashboard/operator/add-batch"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            Add Batch
          </Link>
        </div>
      )}
    </>
  );
}

export default MyBatchesPage;
