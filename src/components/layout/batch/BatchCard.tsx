"use client";

import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { MotionConfig, motion } from "motion/react";
import {
  PiBasketBold,
  PiCalendarBlankBold,
  PiMapPinBold,
  PiPlantBold,
} from "react-icons/pi";
import StatusBadge from "@/components/ui/common/StatusBadge";
import { formatDate, formatPrice } from "@/lib/utils";
import { TPublicBatch } from "@/types";
import placeholder from "@/assets/img/placeholder.svg";

type BatchCardProps = {
  batch: TPublicBatch;
  className?: string;
} & ComponentPropsWithoutRef<"div">;

function BatchCard(props: BatchCardProps) {
  const { batch, className } = props;

  return (
    <MotionConfig reducedMotion="user">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        whileHover={{ y: -4 }}
        className={`flex h-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-50 ${className ? className : ""}`}
      >
        <div className="relative aspect-4/3 w-full overflow-hidden bg-base-200">
          <Image
            src={batch.image || placeholder}
            alt={batch.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="badge badge-neutral absolute top-3 left-3">
            {batch.category}
          </span>
          {batch.availableKg === 0 && (
            <StatusBadge
              type="batch"
              status="sold-out"
              className="absolute top-3 right-3"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-sm font-medium text-primary">
              <PiPlantBold />
              {batch.cropName}
            </p>
            <h3 className="heading-3 line-clamp-2 min-h-14">{batch.title}</h3>
          </div>

          <ul className="space-y-1.5 text-sm text-muted">
            <li className="flex items-center gap-2">
              <PiMapPinBold className="shrink-0 text-base text-primary" />
              {batch.district}
            </li>
            <li className="flex items-center gap-2">
              <PiCalendarBlankBold className="shrink-0 text-base text-primary" />
              Harvest on {formatDate(batch.harvestDate)}
            </li>
            <li className="flex items-center gap-2">
              <PiBasketBold className="shrink-0 text-base text-primary" />
              {batch.farmName}
            </li>
          </ul>

          <div className="mt-auto flex items-end justify-between border-t border-base-300 pt-3">
            <p className="font-title text-2xl font-bold text-base-content">
              {formatPrice(batch.pricePerKg)}
              <span className="text-sm font-normal text-muted"> /kg</span>
            </p>
            <p className="text-sm text-muted">
              <span className="font-semibold text-base-content">
                {batch.availableKg.toLocaleString("en-IN")} kg
              </span>{" "}
              left
            </p>
          </div>

          <Link
            href={`/batches/${batch._id}`}
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
          >
            View Details
          </Link>
        </div>
      </motion.article>
    </MotionConfig>
  );
}

export default BatchCard;
