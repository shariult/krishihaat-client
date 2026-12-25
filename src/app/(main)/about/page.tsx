import React from "react";
import Link from "next/link";
import {
  PiBasketBold,
  PiPlantBold,
} from "react-icons/pi";
import PageHeader from "@/components/ui/common/PageHeader";
import Container from "@/components/ui/common/Container";
import SectionTitle from "@/components/ui/common/SectionTitle";
import { faqs, howItWorksSteps, trustPoints } from "@/data/appData";

const audiences = [
  {
    id: 1,
    title: "For buyers",
    icon: PiBasketBold,
    points: [
      "Reserve the exact kilograms you want before harvest",
      "See the farm, district and harvest date on every batch",
      "Pay online and track each order from your dashboard",
    ],
    href: "/batches",
    cta: "Browse Harvests",
  },
  {
    id: 2,
    title: "For farmer groups",
    icon: PiPlantBold,
    points: [
      "Post an upcoming harvest with your own price per kg",
      "Know the demand and get paid before you pick",
      "Update the batch from open to dispatched to delivered",
    ],
    href: "/register",
    cta: "Sell Your Harvest",
  },
];

function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ id: 1, label: "About" }]}
        heading="About KrishiHaat"
        details="A direct line from verified farmer groups to city kitchens."
      />

      {/* Story */}
      <Container className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="heading-2 mb-4">Why we built it</h2>
          <p className="mb-4 text-muted">
            In Bangladesh, mangoes, lychee, aromatic rice, honey and river fish
            pass through three or four middlemen before they reach a city
            buyer. Farmers receive a low price, and buyers pay more for
            produce they cannot trace.
          </p>
          <p className="text-muted">
            KrishiHaat lets a verified farmer group offer an upcoming harvest
            as a batch. Buyers pre-order the kilograms they want. The farmer
            knows the demand and is paid before harvest, and the buyer gets
            fresh produce at a fair price, straight from the source.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {trustPoints.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                className="rounded-box border border-base-300 bg-base-50 p-5"
              >
                <Icon className="mb-3 text-2xl text-primary" />
                <h3 className="heading-3 mb-1">{item.title}</h3>
                <p className="text-sm text-muted">{item.details}</p>
              </li>
            );
          })}
        </ul>
      </Container>

      {/* How it works */}
      <Container elClassName="bg-base-200">
        <SectionTitle
          heading="How it works"
          headingText="From choosing a batch to opening the box."
          className="mb-10"
        />
        <ol className="grid gap-6 md:grid-cols-2">
          {howItWorksSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.id}
                className="flex gap-5 rounded-box border border-base-300 bg-base-50 p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-content">
                  <Icon className="text-xl" />
                </span>
                <div>
                  <p className="text-sm font-medium text-primary">
                    Step {index + 1}
                  </p>
                  <h3 className="heading-3 mb-1">{step.title}</h3>
                  <p className="text-muted">{step.details}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>

      {/* Audiences */}
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {audiences.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-box border border-base-300 bg-base-50 p-8"
              >
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="text-2xl" />
                </span>
                <h2 className="heading-3 mb-4">{item.title}</h2>
                <ul className="mb-8 list-disc space-y-2 pl-5 text-muted">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link
                  href={item.href}
                  className="btn mt-auto self-start border-0 bg-primary text-primary-content hover:bg-primary-hover"
                >
                  {item.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </Container>

      {/* FAQ */}
      <Container elClassName="bg-base-200">
        <SectionTitle
          heading="Frequently asked questions"
          className="mx-auto mb-8 max-w-3xl"
        />
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((item) => (
            <details
              key={item.id}
              className="collapse collapse-arrow border border-base-300 bg-base-50"
            >
              <summary className="collapse-title font-semibold">
                {item.question}
              </summary>
              <div className="collapse-content text-muted">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </>
  );
}

export default AboutPage;
