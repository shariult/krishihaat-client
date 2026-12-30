import React from "react";
import { redirect } from "next/navigation";
import EmptyData from "@/components/ui/common/EmptyData";
import FormGroup from "@/components/ui/form/FormGroup";
import { getCurrentUser } from "@/lib/authActions";
import { listCropsAction } from "@/lib/batchActions";
import AddBatchForm from "./_components/AddBatchForm";

async function AddBatchPage() {
  const session = await getCurrentUser();
  if (!session) redirect("/signin?toast=auth");
  const { name, email, farmName } = session.user;

  const res = await listCropsAction();
  if (!res.isSuccess) {
    return <EmptyData message={res.error.message} isError hideBtn />;
  }

  const readOnlyFields = [
    { label: "Operator name", value: name },
    { label: "Operator email", value: email },
    { label: "Farm / group name", value: farmName ?? "" },
  ];

  return (
    <>
      <div className="mb-8">
        <h1 className="heading-2">Add a batch</h1>
        <p className="text-muted">
          Offer an upcoming harvest. Buyers can pre-order it until the harvest
          date.
        </p>
      </div>

      <div className="rounded-box border border-base-300 bg-base-50 p-6">
        <AddBatchForm crops={res.data}>
          {readOnlyFields.map((item) => (
            <FormGroup key={item.label} labelText={item.label}>
              <input
                type="text"
                className="input w-full"
                value={item.value}
                readOnly
              />
            </FormGroup>
          ))}
        </AddBatchForm>
      </div>
    </>
  );
}

export default AddBatchPage;
