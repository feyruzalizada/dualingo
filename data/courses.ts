import type { Classroom, Language, Message, User } from "@/lib/types";

export const currentUser: User = {
  id: "u1",
  name: "fiko",
  role: "student",
  avatar: "F",
  language: "Spanish",
};

export const teacher: User = {
  id: "t1",
  name: "Ms. Rodriguez",
  role: "teacher",
  avatar: "R",
  language: "Spanish",
};

export const classrooms: Classroom[] = [
  { id: "c1", name: "Spanish A1", language: "Spanish", emoji: "🇪🇸" },
  { id: "c2", name: "French B1", language: "French", emoji: "🇫🇷" },
  { id: "c3", name: "Japanese N5", language: "Japanese", emoji: "🇯🇵" },
  { id: "c4", name: "German A2", language: "German", emoji: "🇩🇪" },
  { id: "c5", name: "Italian A1", language: "Italian", emoji: "🇮🇹" },
  { id: "c6", name: "Portuguese A2", language: "Portuguese", emoji: "🇧🇷" },
  { id: "c7", name: "Korean A1", language: "Korean", emoji: "🇰🇷" },
  { id: "c8", name: "Chinese HSK1", language: "Chinese", emoji: "🇨🇳" },
  { id: "c9", name: "Russian A1", language: "Russian", emoji: "🇷🇺" },
  { id: "c10", name: "Arabic A1", language: "Arabic", emoji: "🇸🇦" },
];

const makeMsg = (
  id: string,
  user: User,
  text: string,
  lang: Language,
  isoTime: string
): Message => ({
  id,
  user,
  content: { text },
  timestamp: new Date(isoTime),
  flagged: false,
  language: lang,
});

export const seedMessages: Message[] = [
  makeMsg("m1", teacher, "Welcome to Spanish A1! Let's start with greetings.", "Spanish", "2026-03-25T10:00:00"),
  makeMsg("m2", { ...currentUser, id: "u2", name: "Anna", avatar: "A" }, "Hola! Mucho gusto 👋", "Spanish", "2026-03-25T10:02:00"),
  makeMsg("m3", { ...currentUser, id: "u3", name: "Tom", avatar: "T" }, "Buenos días everyone!", "Spanish", "2026-03-25T10:05:00"),
  makeMsg("m4", teacher, "Great job! Now try: ¿Cómo te llamas?", "Spanish", "2026-03-25T10:07:00"),
  makeMsg("m5", currentUser, "Me llamo fiko. Soy de Azerbaijan!", "Spanish", "2026-03-25T10:09:00"),
];
