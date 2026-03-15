"use client";
import { useEffect, useRef } from "react";
import { useMessages } from "@/hooks/useMessages";
import { MessageItem } from "./MessageItem";
import { MessageInput } from "./MessageInput";
import { currentUser } from "@/data/courses";
import type { Language } from "@/lib/types";

interface Props {
  language: Language;
  roomName: string;
  emoji: string;
}

export function ChatRoom({ language, roomName, emoji }: Props) {
  const { messages, send, sending, error, deleteMsg } = useMessages(language);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
        <span className="text-2xl">{emoji}</span>
        <div>
          <p className="font-bold text-gray-800">{roomName}</p>
          <p className="text-xs text-gray-400">{messages.length} messages</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
        {messages.map((msg) => (
          <MessageItem
            key={msg.id}
            message={msg}
            isOwn={msg.user.id === currentUser.id}
            onDelete={msg.user.id === currentUser.id ? deleteMsg : undefined}
          />
        ))}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div className="mx-4 mb-2 px-4 py-2 bg-red-50 border border-red-200 rounded-xl text-sm text-red-500">
          {error}
        </div>
      )}

      <MessageInput language={language} onSend={send} sending={sending} />
    </div>
  );
}
