"use client";

import ConfirmButton from "@/components/ui/common/ConfirmButton";
import { verifyUserAction } from "@/lib/adminActions";
import type { TUser } from "@/types";

function VerifyButton({ user }: { user: TUser }) {
  const label = user.isVerified ? "Unverify" : "Verify";

  return (
    <ConfirmButton
      onConfirm={() => verifyUserAction(user._id, !user.isVerified)}
      title={`${label} ${user.name}?`}
      description={
        user.isVerified
          ? "This operator will not be able to create or change batches."
          : "This operator will be able to create harvest batches."
      }
      triggerLabel={label}
      confirmLabel={label}
      successMessage={
        user.isVerified ? "Operator unverified!" : "Operator verified!"
      }
      triggerClassName={`btn btn-xs w-20 ${user.isVerified ? "btn-outline" : "btn-primary"}`}
      confirmClassName={user.isVerified ? "btn btn-error" : "btn btn-primary"}
    />
  );
}

export default VerifyButton;
