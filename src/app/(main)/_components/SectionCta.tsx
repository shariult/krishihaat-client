import React, { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { PiCheckCircleBold } from "react-icons/pi";
import Container from "@/components/ui/common/Container";

type SectionCtaProps = {
  className?: string;
  elClassName?: string;
} & ComponentPropsWithoutRef<"section">;

const operatorBenefits = [
  "Set your own price per kg",
  "See demand and get paid before harvest",
  "Only verified farmer groups can list batches",
];

function SectionCta(props: SectionCtaProps) {
  const { className, elClassName } = props;

  return (
    <Container
      elClassName={`${elClassName ? elClassName : ""}`}
      className={`${className ? className : ""}`}
    >
      <div className="grid items-center gap-8 rounded-box bg-primary p-8 text-primary-content md:grid-cols-2 md:p-14">
        <div>
          <h2 className="heading-2 mb-4">
            Growing something worth pre-selling?
          </h2>
          <p className="mb-8 max-w-[48ch] opacity-90">
            Signup your farm or group as an operator. Once an admin verifies
            you, you can post a harvest batch and see the demand before you pick
            a single fruit.
          </p>
          <div className="btn-box">
            <Link
              href="/signup"
              className="btn border-0 bg-base-50 text-primary hover:bg-base-200"
            >
              Sell Your Harvest
            </Link>
            <Link
              href="/about"
              className="btn btn-outline border-primary-content/60 text-primary-content hover:border-primary-content hover:bg-primary-content/10"
            >
              See how it works
            </Link>
          </div>
        </div>

        <ul className="space-y-4">
          {operatorBenefits.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <PiCheckCircleBold className="mt-0.5 shrink-0 text-2xl" />
              <span className="text-lg">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}

export default SectionCta;
