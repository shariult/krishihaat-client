import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/common/Container";
import SectionTitle from "@/components/ui/common/SectionTitle";
import placeholder from "@/assets/img/placeholder.svg";
import { listCropsAction } from "@/lib/batchActions";

type SectionCropsProps = {
  className?: string;
  elClassName?: string;
} & ComponentPropsWithoutRef<"section">;

async function SectionCrops(props: SectionCropsProps) {
  const { className, elClassName } = props;

  const res = await listCropsAction(); // active crops only
  if (!res.isSuccess || res.data.length === 0) return null;
  const seasonalCrops = res.data.slice(0, 8);

  return (
    <Container
      elClassName={`${elClassName ? elClassName : ""}`}
      className={`${className ? className : ""}`}
    >
      <SectionTitle
        heading="Crops in season"
        headingSub="What farmers are growing"
        headingText="Pick a crop to see every open batch for it."
        className="mb-10"
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {seasonalCrops.map((crop) => (
          <Link
            key={crop._id}
            href={`/batches?search=${encodeURIComponent(crop.name)}`}
            className="group relative block aspect-4/5 overflow-hidden rounded-box bg-base-200"
          >
            <Image
              src={crop.image || placeholder}
              alt={crop.name}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/30 to-transparent p-4 pt-16 text-white">
              <h3 className="font-title text-lg leading-tight font-semibold">
                {crop.name}
              </h3>
              <p className="text-sm text-white/80">{crop.season}</p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}

export default SectionCrops;
