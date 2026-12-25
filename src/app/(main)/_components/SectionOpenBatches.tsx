import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Container from "@/components/ui/common/Container";
import SectionTitle from "@/components/ui/common/SectionTitle";
import BatchCard from "@/components/layout/batch/BatchCard";
import { homeBatches } from "@/data/mockData";

type SectionOpenBatchesProps = {
  className?: string;
  elClassName?: string;
} & ComponentPropsWithoutRef<"section">;

function SectionOpenBatches(props: SectionOpenBatchesProps) {
  const { className, elClassName } = props;

  return (
    <Container
      elClassName={`${elClassName ? elClassName : ""}`}
      className={`${className ? className : ""}`}
    >
      <SectionTitle
        heading="Open harvest batches"
        headingSub="Latest from the farm"
        headingText="Reserve your kilograms now and receive them after harvest."
        className="mb-10 flex-wrap gap-4"
      >
        <Link href="/batches" className="btn btn-outline">
          View all batches
        </Link>
      </SectionTitle>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {homeBatches.map((batch) => (
          <BatchCard key={batch._id} batch={batch} />
        ))}
      </div>
    </Container>
  );
}

export default SectionOpenBatches;
