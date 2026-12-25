"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatPrice } from "@/lib/utils";
import { TChartPoint } from "@/types";

type RevenueChartProps = {
  data: TChartPoint[];
};

/* The only client file in the admin dashboard: Recharts needs the browser */
function RevenueChart(props: RevenueChartProps) {
  const { data } = props;

  return (
    <div
      className="h-72 w-full"
      role="img"
      aria-label="Bar chart of revenue by crop category"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid
            vertical={false}
            stroke="var(--color-base-300)"
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-muted)", fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={56}
            tick={{ fill: "var(--color-muted)", fontSize: 12 }}
            tickFormatter={(value) => `৳${Number(value) / 1000}k`}
          />
          <Tooltip
            cursor={{ fill: "var(--color-base-200)" }}
            formatter={(value) => [formatPrice(Number(value)), "Revenue"]}
            contentStyle={{
              background: "var(--color-base-50)",
              border: "1px solid var(--color-base-300)",
              borderRadius: 8,
              color: "var(--color-base-content)",
            }}
          />
          <Bar
            dataKey="value"
            fill="var(--color-primary)"
            radius={[6, 6, 0, 0]}
            maxBarSize={56}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;
