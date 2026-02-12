"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/lib/types";
import { ChatBubble } from "./ChatBubble";

interface ChatHistoryProps {
  messages: Message[];
}

export function ChatHistory({ messages }: ChatHistoryProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((msg, i) => (
        <ChatBubble key={i} message={msg} />
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
