import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  PiArrowClockwiseBold,
  PiPaperPlaneRightBold,
  PiSparkleBold,
  PiWarningBold,
} from "react-icons/pi";
import PageHeader from "@/components/ui/common/PageHeader";
import Container from "@/components/ui/common/Container";
import FormEl from "@/components/ui/form/FormEl";
import { mockUser } from "@/data/mockData";
import { formatDate, formatPrice, getBatchById } from "@/lib/utils";

type TChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  batchIds?: string[];
};

/* Static sample conversation. The real answers will come from POST /api/ai/chat */
const messages: TChatMessage[] = [
  {
    id: 1,
    role: "assistant",
    text: "Hi, I am the KrishiHaat Harvest Assistant. Ask me what is open right now, which batch fits your budget, or how to store what you buy.",
  },
  {
    id: 2,
    role: "user",
    text: "I need about 10 kg of good mango for my family. What is open right now?",
  },
  {
    id: 3,
    role: "assistant",
    text: "Two Himsagar batches from Chapainawabganj are open for pre-order. The first is the better price, and the second is a larger, premium grade. Both ship after the harvest date.",
    batchIds: ["batch-01", "batch-02"],
  },
  {
    id: 4,
    role: "user",
    text: "Thanks. How should I store the mangoes after delivery?",
  },
];

const suggestedPrompts = [
  "Which mango batches are open?",
  "Find honey under 600 taka per kg",
  "What is open in Dinajpur?",
  "How do I store hilsa after delivery?",
];

const capabilities = [
  "Recommend open batches that match your quantity and budget",
  "Compare prices, harvest dates and districts",
  "Share storage tips and simple recipes for a crop",
];

function AiAssistantPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ id: 1, label: "AI Assistant" }]}
        heading="Harvest Assistant"
        details="Ask about open batches, prices and storage. Answers use the live batches on KrishiHaat."
      />

      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Chat */}
          <div className="flex flex-col overflow-hidden rounded-box border border-base-300 bg-base-50 lg:col-span-2">
            <div
              className="flex max-h-136 min-h-96 flex-col gap-6 overflow-y-auto p-5 sm:p-6"
              aria-live="polite"
            >
              {messages.map((message) => {
                const isUser = message.role === "user";
                return (
                  <div
                    key={message.id}
                    className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}
                  >
                    {isUser ? (
                      <Image
                        src={mockUser.image}
                        alt={mockUser.name}
                        width={36}
                        height={36}
                        className="h-9 w-9 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-content">
                        <PiSparkleBold />
                      </span>
                    )}

                    <div
                      className={`max-w-[85%] space-y-3 ${isUser ? "items-end" : ""}`}
                    >
                      <p
                        className={`rounded-box px-4 py-3 ${
                          isUser
                            ? "rounded-tr-none bg-primary text-primary-content"
                            : "rounded-tl-none bg-base-200"
                        }`}
                      >
                        {message.text}
                      </p>

                      {message.batchIds?.map((id) => {
                        const batch = getBatchById(id);
                        if (!batch) return null;
                        return (
                          <Link
                            key={id}
                            href={`/batches/${batch._id}`}
                            className="flex items-center gap-3 rounded-box border border-base-300 bg-base-50 p-3 hover:border-primary"
                          >
                            <Image
                              src={batch.image}
                              alt={batch.title}
                              width={56}
                              height={56}
                              className="h-14 w-14 shrink-0 rounded-lg object-cover"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="line-clamp-1 block font-medium">
                                {batch.title}
                              </span>
                              <span className="block text-sm text-muted">
                                {formatPrice(batch.pricePerKg)} /kg &middot;
                                harvest {formatDate(batch.harvestDate)}
                              </span>
                            </span>
                            <span className="text-sm font-medium text-primary">
                              View
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Loading state: shown while the assistant is answering */}
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-content">
                  <PiSparkleBold />
                </span>
                <p className="flex items-center gap-2 rounded-box rounded-tl-none bg-base-200 px-4 py-3 text-muted">
                  <span className="loading loading-dots loading-sm"></span>
                  Thinking
                </p>
              </div>
            </div>

            {/* Error state: shown if the request fails or the free-tier limit is reached */}
            <div className="px-5 sm:px-6">
              <div role="alert" className="alert alert-error alert-soft">
                <PiWarningBold className="text-xl" />
                <span>
                  The assistant is busy right now. The free usage limit may have
                  been reached, so please try again in a minute.
                </span>
                <button type="button" className="btn btn-sm">
                  <PiArrowClockwiseBold />
                  Retry
                </button>
              </div>
            </div>

            <div className="border-t border-base-300 p-4 sm:p-5">
              <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="btn btn-outline btn-sm whitespace-nowrap"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <FormEl className="flex gap-3">
                <input
                  type="text"
                  name="message"
                  className="input flex-1"
                  placeholder="Ask about a crop, a district or a budget"
                  aria-label="Your message"
                />
                <button
                  type="submit"
                  className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
                >
                  <PiPaperPlaneRightBold />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </FormEl>
            </div>
          </div>

          {/* Side panel */}
          <aside className="space-y-6">
            <div className="rounded-box border border-base-300 bg-base-50 p-6">
              <h2 className="heading-3 mb-4">What I can help with</h2>
              <ul className="list-disc space-y-2 pl-5 text-muted">
                {capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-box bg-base-200 p-6 text-sm text-muted">
              <p className="mb-2 font-medium text-base-content">
                Good to know
              </p>
              <p>
                The assistant only suggests batches that are open on KrishiHaat.
                Always check the batch page for the final price, harvest date and
                minimum order before you pre-order.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}

export default AiAssistantPage;
