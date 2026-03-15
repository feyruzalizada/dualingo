"use client";
import type { Message, TextContent } from "@/lib/types";
import { isTeacher } from "@/lib/types";

interface Props<T extends TextContent> {
  message: Message<T>;
  isOwn: boolean;
  onDelete?: (id: string) => void;
}

function formatTime(date: Date) {
  return new Date(date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function MessageItem<T extends TextContent>({ message, isOwn, onDelete }: Props<T>) {
  const { user, content, timestamp, flagged } = message;

  return (
    <div className={`flex gap-3 items-start ${isOwn ? "flex-row-reverse" : ""}`}>
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 ${
          isTeacher(user) ? "bg-yellow-400" : "bg-green-500"
        }`}
      >
        {user.avatar}
      </div>

      <div className={`max-w-sm ${isOwn ? "items-end" : "items-start"} flex flex-col gap-1`}>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500">{user.name}</span>
          {isTeacher(user) && (
            <span className="text-xs bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded-full font-medium">
              Teacher
            </span>
          )}
          <span className="text-xs text-gray-300" suppressHydrationWarning>{formatTime(timestamp)}</span>
        </div>

        <div
          className={`px-4 py-2 rounded-2xl text-sm ${
            flagged
              ? "bg-red-50 text-red-400 border border-red-200"
              : isOwn
              ? "bg-green-500 text-white"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {flagged && <span className="mr-1">⚠️</span>}
          {content.text}
        </div>

        {onDelete && (
          <button
            onClick={() => onDelete(message.id)}
            className="text-xs text-gray-300 hover:text-red-400 transition"
          >
            delete
          </button>
        )}
      </div>
    </div>
  );
}
