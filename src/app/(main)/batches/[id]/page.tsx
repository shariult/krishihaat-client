import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  PiCalendarBlankBold,
  PiMapPinBold,
  PiPackageBold,
  PiTruckBold,
  PiUserBold,
} from "react-icons/pi";
import Breadcrumbs from "@/components/ui/common/Breadcrumbs";
import Container from "@/components/ui/common/Container";
import StatusBadge from "@/components/ui/common/StatusBadge";
import BatchOrderModal from "./_components/BatchOrderModal";
import Link from "next/link";
import placeholder from "@/assets/img/placeholder.svg";
import EmptyData from "@/components/ui/common/EmptyData";
import { getCurrentUser } from "@/lib/authActions";
import { getBatchAction } from "@/lib/batchActions";
import { formatDate, formatPrice } from "@/lib/utils";

type BatchDetailsPageProps = {
  params: Promise<{ id: string }>;
};

async function BatchDetailsPage(props: BatchDetailsPageProps) {
  const { id } = await props.params;
  const res = await getBatchAction(id);

  if (!res.isSuccess) {
    // 400 is an id that isn't a valid MongoDB id
    if (res.error.status === 404 || res.error.status === 400) notFound();
    return <EmptyData message={res.error.message} isError hideBtn />;
  }
  const batch = res.data;
  const session = await getCurrentUser();

  // why the batch can't be ordered, if it can't
  const closedReason =
    batch.status !== "open"
      ? "This batch is no longer open"
      : batch.availableKg === 0
        ? "Sold out"
        : new Date(batch.harvestDate) <= new Date()
          ? "The harvest date has passed"
          : null;

  const facts = [
    { id: 1, label: "District", value: batch.district, icon: PiMapPinBold },
    {
      id: 2,
      label: "Harvest date",
      value: formatDate(batch.harvestDate),
      icon: PiCalendarBlankBold,
    },
    {
      id: 3,
      label: "Minimum order",
      value: `${batch.minOrderKg} kg`,
      icon: PiPackageBold,
    },
    {
      id: 4,
      label: "Delivery charge",
      value: `${formatPrice(batch.deliveryCharge)} per order`,
      icon: PiTruckBold,
    },
  ];

  return (
    <>
      <Container className="py-10">
        <Breadcrumbs
          className="mb-6"
          data={[
            { id: 1, label: "Harvest Batches", slug: "/batches" },
            { id: 2, label: batch.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Left: image and description */}
          <div className="lg:col-span-3">
            <div className="relative mb-8 aspect-4/3 w-full overflow-hidden rounded-box bg-base-200">
              <Image
                src={batch.image || placeholder}
                alt={batch.title}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>

            <h2 className="heading-3 mb-3">About this batch</h2>
            <p className="mb-8 max-w-[68ch] text-muted">{batch.description}</p>

            <h2 className="heading-3 mb-4">Batch details</h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              {facts.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 rounded-box border border-base-300 bg-base-50 p-4"
                  >
                    <Icon className="mt-0.5 shrink-0 text-xl text-primary" />
                    <div>
                      <dt className="text-sm text-muted">{item.label}</dt>
                      <dd className="font-semibold">{item.value}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Right: order summary */}
          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-box border border-base-300 bg-base-50 p-6 lg:sticky lg:top-24">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="badge badge-neutral">{batch.category}</span>
                <StatusBadge type="batch" status={batch.status} />
                {batch.availableKg === 0 && (
                  <StatusBadge type="batch" status="sold-out" />
                )}
              </div>

              <p className="mb-1 text-sm font-medium text-primary">
                {batch.cropName}
              </p>
              <h1 className="heading-2 mb-4">{batch.title}</h1>

              <p className="mb-5 font-title text-3xl font-bold">
                {formatPrice(batch.pricePerKg)}
                <span className="text-base font-normal text-muted"> /kg</span>
              </p>

              <div className="mb-6">
                <progress
                  className="progress progress-primary mb-2 w-full"
                  value={batch.availableKg}
                  max={batch.totalKg}
                ></progress>
                <p className="text-sm text-muted">
                  <span className="font-semibold text-base-content">
                    {batch.availableKg.toLocaleString("en-IN")} kg
                  </span>{" "}
                  available out of {batch.totalKg.toLocaleString("en-IN")} kg
                </p>
              </div>

              {closedReason ? (
                <button type="button" className="btn btn-block" disabled>
                  {closedReason}
                </button>
              ) : !session ? (
                <Link
                  href={`/signin?redirect=/batches/${batch._id}`}
                  className="btn btn-block border-0 bg-primary text-primary-content hover:bg-primary-hover"
                >
                  Pre-order Now
                </Link>
              ) : session.user.role !== "user" ? (
                <>
                  <button type="button" className="btn btn-block" disabled>
                    Pre-order Now
                  </button>
                  <p className="mt-2 text-center text-sm text-warning">
                    Only buyers can place orders.
                  </p>
                </>
              ) : (
                <label
                  htmlFor="order-modal"
                  className="btn btn-block border-0 bg-primary text-primary-content hover:bg-primary-hover"
                >
                  Pre-order Now
                </label>
              )}
              <p className="mt-3 text-center text-sm text-muted">
                Orders close on the harvest date. Payment is taken online.
              </p>
            </div>

            <div className="rounded-box border border-base-300 bg-base-50 p-6">
              <h2 className="heading-3 mb-4">Sold by</h2>
              <p className="font-semibold">{batch.farmName}</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <PiUserBold className="text-base text-primary" />
                  {batch.operatorName}
                </li>
                <li className="flex items-center gap-2">
                  <PiMapPinBold className="text-base text-primary" />
                  {batch.operatorDistrict || batch.district}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>

      {!closedReason && session?.user.role === "user" && (
        <BatchOrderModal batch={batch} user={session.user} />
      )}
    </>
  );
}

export default BatchDetailsPage;
