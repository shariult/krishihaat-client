import React, { ComponentPropsWithoutRef } from "react";
import { TStat } from "@/types";

type StatCardProps = {
  stat: TStat;
  className?: string;
} & ComponentPropsWithoutRef<"div">;

function StatCard(props: StatCardProps) {
  const { stat, className, ...rest } = props;
  const Icon = stat.icon;

  return (
    <div
      className={`flex items-start justify-between gap-4 rounded-box border border-base-300 bg-base-50 p-5 ${className ? className : ""}`}
      {...rest}
    >
      <div className="min-w-0">
        <p className="text-sm text-muted">{stat.label}</p>
        <p className="mt-1 font-title text-3xl font-bold break-words">
          {stat.value}
        </p>
        {stat.hint && <p className="mt-1 text-sm text-muted">{stat.hint}</p>}
      </div>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
        <Icon className="text-2xl" />
      </span>
    </div>
  );
}

export default StatCard;
