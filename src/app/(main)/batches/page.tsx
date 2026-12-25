import React from "react";
import Link from "next/link";
import { PiBasketBold } from "react-icons/pi";
import PageHeader from "@/components/ui/common/PageHeader";
import Container from "@/components/ui/common/Container";
import Pagination from "@/components/ui/common/Pagination";
import BatchCard from "@/components/layout/batch/BatchCard";
import BatchFilters from "./_components/BatchFilters";
import { openBatches } from "@/data/mockData";

/* Static preview of page 1 of 2, 9 batches per page */
const limit = 9;
const page = 1;
const total = openBatches.length;
const totalPages = Math.ceil(total / limit);
const pageBatches = openBatches.slice((page - 1) * limit, page * limit);
const urlQuery = new URLSearchParams();

function BatchesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ id: 1, label: "Harvest Batches" }]}
        heading="Harvest batches"
        details="Every open batch from verified farmer groups. Filter by crop, district or price, then pre-order the kilograms you need."
      />

      <Container className="py-12">
        <BatchFilters className="mb-8" />

        <p className="mb-6 text-sm text-muted" aria-live="polite">
          Showing {pageBatches.length} of {total} open batches
        </p>

        {pageBatches.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pageBatches.map((batch) => (
              <BatchCard key={batch._id} batch={batch} />
            ))}
          </div>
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

        <Pagination page={page} totalPages={totalPages} urlQuery={urlQuery} />
      </Container>
    </>
  );
}

export default BatchesPage;
