"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PiArrowClockwiseBold,
  PiPaperPlaneRightBold,
  PiSparkleBold,
  PiWarningBold,
} from "react-icons/pi";
import UserDemoImg from "@/components/ui/user/UserDemoImg";
import { sendChatMessageAction } from "@/lib/chatActions";
import ChatMarkdown from "./ChatMarkdown";

type TChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

type ChatPanelProps = {
  userName: string;
  userImage?: string | null;
};

const WELCOME: TChatMessage = {
  id: 1,
  role: "assistant",
  text: "Hi, I am the KrishiHaat Harvest Assistant. Ask me what is open right now, which batch fits your budget, or how to store what you buy.",
};

const suggestedPrompts = [
  "Which mango batches are open?",
  "Find honey under 600 taka per kg",
  "What is open in Dinajpur?",
  "How do I store hilsa after delivery?",
];

function ChatPanel({ userName, userImage }: ChatPanelProps) {
  const [messages, setMessages] = useState<TChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<{ text: string; question: string } | null>(
    null,
  );
  const nextId = useRef(2);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // scrolls the chat box only, not the whole page
    const list = listRef.current;
    list?.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, isPending]);

  function addMessage(role: TChatMessage["role"], text: string) {
    const id = nextId.current++;
    setMessages((current) => [...current, { id, role, text }]);
  }

  async function askAssistant(question: string) {
    setError(null);
    setIsPending(true);
    try {
      const res = await sendChatMessageAction(question);
      if (res.isSuccess) addMessage("assistant", res.data.message);
      else setError({ text: res.error.message, question });
    } catch {
      setError({ text: "Could not reach the server.", question });
    } finally {
      setIsPending(false);
    }
  }

  function send(text: string) {
    const question = text.trim();
    if (!question || isPending) return;

    addMessage("user", question);
    setInput("");
    askAssistant(question);
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-box border border-base-300 bg-base-50 lg:col-span-2">
      <div
        ref={listRef}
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
              {!isUser ? (
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-content">
                  <PiSparkleBold />
                </span>
              ) : userImage ? (
                <Image
                  src={userImage}
                  alt={userName}
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
              ) : (
                <UserDemoImg name={userName} className="shrink-0" />
              )}

              <div
                className={`max-w-[85%] rounded-box px-4 py-3 ${
                  isUser
                    ? "rounded-tr-none bg-primary whitespace-pre-wrap text-primary-content"
                    : "rounded-tl-none bg-base-200"
                }`}
              >
                {isUser ? (
                  message.text
                ) : (
                  <ChatMarkdown content={message.text} />
                )}
              </div>
            </div>
          );
        })}

        {isPending && (
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-content">
              <PiSparkleBold />
            </span>
            <p className="flex items-center gap-2 rounded-box rounded-tl-none bg-base-200 px-4 py-3 text-muted">
              <span className="loading loading-dots loading-sm"></span>
              Thinking
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="px-5 pb-4 sm:px-6">
          <div role="alert" className="alert alert-error alert-soft">
            <PiWarningBold className="text-xl" />
            <span>{error.text}</span>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => askAssistant(error.question)}
            >
              <PiArrowClockwiseBold />
              Retry
            </button>
          </div>
        </div>
      )}

      <div className="border-t border-base-300 p-4 sm:p-5">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="btn btn-outline btn-sm whitespace-nowrap"
              disabled={isPending}
              onClick={() => send(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          className="flex gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <input
            type="text"
            className="input flex-1"
            placeholder="Ask about a crop, a district or a budget"
            aria-label="Your message"
            maxLength={2000}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn border-0 bg-primary text-primary-content hover:bg-primary-hover"
            disabled={!input.trim() || isPending}
          >
            <PiPaperPlaneRightBold />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatPanel;
