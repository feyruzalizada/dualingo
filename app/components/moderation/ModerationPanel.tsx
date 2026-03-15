"use client";
import type { Message } from "@/lib/types";
import { isFlagged } from "@/lib/types";

interface Props {
  messages: Message[];
}

export function ModerationPanel({ messages }: Props) {
  const flagged = messages.filter(isFlagged);

  return (
    <div className="w-64 border-l border-gray-100 p-4 hidden lg:block">
      <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-3">
        Moderation
      </p>

      {flagged.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-2xl mb-1">✅</p>
          <p className="text-xs text-gray-400">All messages are clean</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {flagged.map((msg) => (
            <div
              key={msg.id}
              className="p-2 bg-red-50 border border-red-100 rounded-lg text-xs"
            >
              <p className="font-semibold text-red-500">{msg.user.name}</p>
              <p className="text-gray-500 mt-0.5 truncate">{msg.content.text}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-2">
          Stats
        </p>
        <div className="flex flex-col gap-1 text-xs text-gray-500">
          <p>Total messages: {messages.length}</p>
          <p>Flagged: {flagged.length}</p>
          <p>
            Clean rate:{" "}
            {messages.length
              ? Math.round(((messages.length - flagged.length) / messages.length) * 100)
              : 100}
            %
          </p>
        </div>
      </div>
    </div>
  );
}
