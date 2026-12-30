"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import BatchForm from "@/components/layout/batch/BatchForm";
import type { TCrop } from "@/types";

function AddBatchForm({
  crops,
  children,
}: {
  crops: TCrop[];
  children: ReactNode;
}) {
  const router = useRouter();

  return (
    <BatchForm
      crops={crops}
      onSaved={() => router.push("/dashboard/operator/my-batches")}
    >
      {children}
    </BatchForm>
  );
}

export default AddBatchForm;
