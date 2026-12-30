"use client";

import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PiMagnifyingGlassBold } from "react-icons/pi";
import FormEl from "@/components/ui/form/FormEl";
import FormGroup from "@/components/ui/form/FormGroup";
import { batchSortOptions, cropCategories, districts } from "@/data/appData";

type BatchFiltersProps = {
  className?: string;
} & ComponentPropsWithoutRef<"form">;

/*
 * Keeps search, category, district and sort in the URL, so a reload shows
 * the same results. `page` is left out, which goes back to page 1.
 */
function BatchFilters(props: BatchFiltersProps) {
  const { className, ...rest } = props;
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const params = new URLSearchParams();
    new FormData(e.currentTarget).forEach((value, key) => {
      const text = String(value).trim();
      if (text) params.set(key, text);
    });
    router.push(`/batches?${params}`);
  }

  return (
    <FormEl
      onSubmit={handleSubmit}
      className={`grid gap-4 rounded-box border border-base-300 bg-base-50 p-5 sm:grid-cols-2 lg:grid-cols-12 ${className ? className : ""}`}
      {...rest}
    >
      <FormGroup labelText="Search" className="lg:col-span-4">
        <label className="input w-full">
          <PiMagnifyingGlassBold className="text-lg text-muted" />
          <input
            type="search"
            name="search"
            defaultValue={searchParams.get("search") ?? ""}
            placeholder="Batch title or crop name"
          />
        </label>
      </FormGroup>

      <FormGroup labelText="Category" className="lg:col-span-2">
        <select
          name="category"
          className="select w-full"
          defaultValue={searchParams.get("category") ?? ""}
        >
          <option value="">All categories</option>
          {cropCategories.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
      </FormGroup>

      <FormGroup labelText="District" className="lg:col-span-2">
        <select
          name="district"
          className="select w-full"
          defaultValue={searchParams.get("district") ?? ""}
        >
          <option value="">All districts</option>
          {districts.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </FormGroup>

      <FormGroup labelText="Sort by" className="lg:col-span-2">
        <select
          name="sort"
          className="select w-full"
          defaultValue={searchParams.get("sort") ?? ""}
        >
          {batchSortOptions.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </FormGroup>

      <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-2">
        <button
          type="submit"
          className="btn flex-1 border-0 bg-primary text-primary-content hover:bg-primary-hover"
        >
          Apply
        </button>
        <Link href="/batches" className="btn btn-ghost">
          Reset
        </Link>
      </div>
    </FormEl>
  );
}

export default BatchFilters;
