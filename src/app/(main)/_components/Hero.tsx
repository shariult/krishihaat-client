"use client";

import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { MotionConfig, motion } from "motion/react";
import { PiCheckCircleBold } from "react-icons/pi";
import Container from "@/components/ui/common/Container";
import { trustPoints } from "@/data/appData";
import placeholder from "@/assets/img/placeholder.svg";
import type { TPublicBatch } from "@/types";
import { formatDate, formatPrice } from "@/lib/utils";

type HeroProps = {
  featured?: TPublicBatch; // the newest open batch
  className?: string;
  elClassName?: string;
} & ComponentPropsWithoutRef<"section">;

function Hero(props: HeroProps) {
  const { featured, className, elClassName } = props;

  return (
    <MotionConfig reducedMotion="user">
      <Container
        elClassName={`bg-base-200 ${elClassName ? elClassName : ""}`}
        className={`grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24 ${className ? className : ""}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="heading-1 mb-5">
            Pre-order this season&apos;s harvest, straight from the farmer
          </h1>
          <p className="mb-8 max-w-[52ch] text-lg text-muted">
            Verified farmer groups post their upcoming harvest. You reserve the
            kilograms you want, pay online, and get the produce fresh after it
            is picked.
          </p>

          <div className="btn-box mb-8">
            <Link
              href="/batches"
              className="btn btn-lg border-0 bg-primary text-primary-content hover:bg-primary-hover"
            >
              Browse Harvests
            </Link>
            <Link href="/signup" className="btn btn-outline btn-lg">
              Sell Your Harvest
            </Link>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {trustPoints.slice(0, 3).map((item) => (
              <li key={item.id} className="flex items-center gap-2">
                <PiCheckCircleBold className="text-lg text-primary" />
                {item.title}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="relative aspect-5/4 w-full overflow-hidden rounded-box">
            <Image
              src={featured?.image || placeholder}
              alt={featured?.cropName ?? "Fresh harvest"}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mx-4 -mt-16 rounded-box border border-base-300 bg-base-50 p-5 shadow-lg sm:absolute sm:bottom-5 sm:left-5 sm:mx-0 sm:mt-0 sm:w-72"
            >
              <p className="text-sm font-medium text-primary">
                Open for pre-order
              </p>
              <p className="heading-3 mb-3 line-clamp-2">{featured.title}</p>
              <progress
                className="progress progress-primary mb-2 w-full"
                value={featured.availableKg}
                max={featured.totalKg}
              ></progress>
              <p className="mb-3 text-sm text-muted">
                {featured.availableKg.toLocaleString("en-IN")} of{" "}
                {featured.totalKg.toLocaleString("en-IN")} kg still available
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">
                  Harvest {formatDate(featured.harvestDate)}
                </span>
                <span className="font-semibold">
                  {formatPrice(featured.pricePerKg)} /kg
                </span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </Container>
    </MotionConfig>
  );
}

export default Hero;
