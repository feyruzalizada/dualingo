"use client";
import { useState } from "react";
import { classrooms } from "@/data/courses";
import { ChatRoom } from "@/app/components/chat/ChatRoom";
import { ErrorBoundary } from "@/app/components/ui/ErrorBoundary";
import type { Classroom } from "@/lib/types";

export default function Home() {
  const [active, setActive] = useState<Classroom>(classrooms[0]);

  return (
    <div className="flex h-screen bg-white">
      <aside className="w-56 border-r border-gray-100 flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🦉</span>
            <span className="font-black text-green-500 text-lg">duolingo</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">Classroom Chat</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          <p className="px-4 py-2 text-xs font-bold uppercase tracking-wide text-gray-400">
            Courses
          </p>
          {classrooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setActive(room)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition ${
                active.id === room.id
                  ? "bg-green-50 text-green-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span>{room.emoji}</span>
              <span>{room.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">
              F
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700">fiko</p>
              <p className="text-xs text-gray-400">Student</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-hidden">
        <ErrorBoundary>
          <ChatRoom
            key={active.id}
            language={active.language}
            roomName={active.name}
            emoji={active.emoji}
          />
        </ErrorBoundary>
      </main>
    </div>
  );
}
