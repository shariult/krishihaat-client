import React from "react";
import Link from "next/link";
import { PiBasketBold } from "react-icons/pi";
import PageHeader from "@/components/ui/common/PageHeader";
import Container from "@/components/ui/common/Container";
import EmptyData from "@/components/ui/common/EmptyData";
import Pagination from "@/components/ui/common/Pagination";
import BatchCard from "@/components/layout/batch/BatchCard";
import { listBatchesAction } from "@/lib/batchActions";
import BatchFilters from "./_components/BatchFilters";

const queryKeys = ["search", "category", "district", "sort", "page"];

type BatchesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function BatchesPage(props: BatchesPageProps) {
  const searchParams = await props.searchParams;

  // only the known keys are passed on to the API
  const query: Record<string, string> = {};
  queryKeys.forEach((key) => {
    const value = searchParams[key];
    if (typeof value === "string" && value) query[key] = value;
  });

  const res = await listBatchesAction({ ...query, limit: "9" });

  return (
    <>
      <PageHeader
        crumbs={[{ id: 1, label: "Harvest Batches" }]}
        heading="Harvest batches"
        details="Every open batch from verified farmer groups. Filter by crop, district or price, then pre-order the kilograms you need."
      />

      <Container className="py-12">
        {/* the key resets the inputs when the URL changes */}
        <BatchFilters key={new URLSearchParams(query).toString()} className="mb-8" />

        {!res.isSuccess ? (
          <EmptyData message={res.error.message} isError hideBtn />
        ) : res.data.batches.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-muted" aria-live="polite">
              Showing {res.data.batches.length} of {res.data.total} open batches
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {res.data.batches.map((batch) => (
                <BatchCard key={batch._id} batch={batch} />
              ))}
            </div>
            <Pagination
              page={res.data.page}
              totalPages={res.data.totalPages}
              urlQuery={new URLSearchParams(query)}
            />
          </>
        ) : (
          <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 bg-base-50 px-6 py-20 text-center">
            <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary">
              <PiBasketBold className="text-3xl" />
            </span>
            <h2 className="heading-3 mb-2">No batches match your search</h2>
            <p className="mb-6 max-w-[44ch] text-muted">
              Try a different crop name, remove a filter, or check back soon.
              Farmers post new harvests every week.
            </p>
            <Link href="/batches" className="btn btn-outline">
              Clear all filters
            </Link>
          </div>
        )}
      </Container>
    </>
  );
}

export default BatchesPage;
