"use client";

import ConfirmButton from "@/components/ui/common/ConfirmButton";
import { seedDataAction } from "@/lib/adminActions";

function SeedButton() {
  return (
    <ConfirmButton
      onConfirm={seedDataAction}
      title="Reset to demo data?"
      description="This permanently deletes ALL crops, batches, orders and payments, then adds the demo data again. Other user accounts are kept."
      triggerLabel="Seed demo data"
      confirmLabel="Delete and seed"
      loadingLabel="Seeding..."
      successMessage="Demo data seeded!"
      triggerClassName="btn btn-error btn-outline btn-sm"
    />
  );
}

export default SeedButton;
