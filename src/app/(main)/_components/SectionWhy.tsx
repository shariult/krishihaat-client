import React, { ComponentPropsWithoutRef } from "react";
import Image from "next/image";
import Container from "@/components/ui/common/Container";
import SectionTitle from "@/components/ui/common/SectionTitle";
import { testimonials, trustPoints } from "@/data/appData";

type SectionWhyProps = {
  className?: string;
  elClassName?: string;
} & ComponentPropsWithoutRef<"section">;

function SectionWhy(props: SectionWhyProps) {
  const { className, elClassName } = props;

  return (
    <Container
      elClassName={`${elClassName ? elClassName : ""}`}
      className={`${className ? className : ""}`}
    >
      <div className="mb-20 grid gap-12 lg:grid-cols-5">
        <SectionTitle
          heading="Why buy from farmers"
          headingSub="Fair for both sides"
          headingText="Mangoes, lychee, rice, honey and fish often pass through three or four traders before they reach you. Pre-orders cut that chain down to one step."
          className="lg:col-span-2"
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
          {trustPoints.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                className="rounded-box border border-base-300 bg-base-50 p-6"
              >
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="text-2xl" />
                </span>
                <h3 className="heading-3 mb-2">{item.title}</h3>
                <p className="text-muted">{item.details}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <h3 className="heading-2 mb-8">What buyers and farmers say</h3>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((item) => (
          <figure
            key={item.id}
            className="flex h-full flex-col justify-between gap-6 rounded-box border border-base-300 bg-base-50 p-6"
          >
            <blockquote className="text-base-content">{item.quote}</blockquote>
            <figcaption className="flex items-center gap-3">
              <Image
                src={item.image}
                alt={item.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover"
              />
              <span>
                <span className="block font-semibold">{item.name}</span>
                <span className="block text-sm text-muted">
                  {item.role}, {item.location}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Container>
  );
}

export default SectionWhy;
