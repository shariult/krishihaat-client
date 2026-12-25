import React, { ComponentPropsWithoutRef } from "react";
import Container from "@/components/ui/common/Container";
import SectionTitle from "@/components/ui/common/SectionTitle";
import { howItWorksSteps } from "@/data/appData";

type SectionHowProps = {
  className?: string;
  elClassName?: string;
} & ComponentPropsWithoutRef<"section">;

function SectionHow(props: SectionHowProps) {
  const { className, elClassName } = props;

  return (
    <Container
      elClassName={`${elClassName ? elClassName : ""}`}
      className={`${className ? className : ""}`}
    >
      <SectionTitle
        heading="How KrishiHaat works"
        headingSub="Four steps from field to home"
        headingText="No middlemen, no guessing. You see the farm, the date and the price before you pay."
        className="mb-12"
      />

      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {howItWorksSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li
              key={step.id}
              className="relative lg:after:absolute lg:after:top-7 lg:after:left-18 lg:after:right-0 lg:after:border-t-2 lg:after:border-dashed lg:after:border-base-300 lg:last:after:hidden"
            >
              <span className="relative z-10 mb-5 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-content">
                <Icon className="text-2xl" />
              </span>
              <p className="mb-1 text-sm font-medium text-primary">
                Step {index + 1}
              </p>
              <h3 className="heading-3 mb-2">{step.title}</h3>
              <p className="text-muted">{step.details}</p>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}

export default SectionHow;
