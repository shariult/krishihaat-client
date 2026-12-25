import React, { ComponentPropsWithoutRef } from "react";
import { getStatus } from "@/lib/utils";
import { TStatusType } from "@/types";

type StatusBadgeProps = {
  type: TStatusType;
  status: string;
  className?: string;
} & ComponentPropsWithoutRef<"span">;

function StatusBadge(props: StatusBadgeProps) {
  const { type, status, className, ...rest } = props;
  const item = getStatus(type, status);

  return (
    <span
      className={`badge badge-soft whitespace-nowrap ${item.className} ${className ? className : ""}`}
      {...rest}
    >
      {item.title}
    </span>
  );
}

export default StatusBadge;
