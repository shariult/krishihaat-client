import React from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/common/PageHeader";
import Container from "@/components/ui/common/Container";
import { getCurrentUser } from "@/lib/authActions";
import ChatPanel from "./_components/ChatPanel";

const capabilities = [
  "Recommend open batches that match your quantity and budget",
  "Compare prices, harvest dates and districts",
  "Share storage tips and simple recipes for a crop",
];

async function AiAssistantPage() {
  const session = await getCurrentUser();

  return (
    <>
      <PageHeader
        crumbs={[{ id: 1, label: "AI Assistant" }]}
        heading="Harvest Assistant"
        details="Ask about open batches, prices and storage. Answers use the live batches on KrishiHaat."
      />

      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {session ? (
            <ChatPanel
              userName={session.user.name}
              userImage={session.user.image}
            />
          ) : (
            <div className="flex min-h-96 flex-col items-center justify-center rounded-box border border-base-300 bg-base-50 p-8 text-center lg:col-span-2">
              <h2 className="heading-3 mb-2">Sign in to chat</h2>
              <p className="mb-6 text-muted">
                The assistant is available to signed-in members.
              </p>
              <Link
                href="/signin?redirect=/ai-assistant"
                className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
              >
                Sign In
              </Link>
            </div>
          )}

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
