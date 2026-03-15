"use client";
import { useState } from "react";
import type { Message, Language } from "@/lib/types";
import { seedMessages, currentUser } from "@/data/courses";
import { filterContent } from "@/lib/filter";
import { ApiError } from "@/lib/types";

export function useMessages(language: Language) {
  const [messages, setMessages] = useState<Message[]>(seedMessages);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = async (text: string) => {
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language }),
      });

      const json = await res.json();

      if (!json.ok) {
        throw new ApiError(res.status, json.error);
      }

      const filter = filterContent(text);

      const newMsg: Message = {
        id: Date.now().toString(),
        user: currentUser,
        content: { text: filter.cleaned },
        timestamp: new Date(),
        flagged: !filter.passed,
        language,
      };

      setMessages((prev) => [...prev, newMsg]);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Failed to send message");
      }
    } finally {
      setSending(false);
    }
  };

  const deleteMsg = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  return { messages, send, sending, error, deleteMsg };
}
