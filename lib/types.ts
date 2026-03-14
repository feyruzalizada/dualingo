export type Language =
  | "Spanish"
  | "French"
  | "Japanese"
  | "German"
  | "Italian"
  | "Portuguese"
  | "Korean"
  | "Chinese"
  | "Russian"
  | "Arabic";

export type Role = "student" | "teacher";

export interface User {
  id: string;
  name: string;
  role: Role;
  avatar: string;
  language: Language;
}

export interface TextContent {
  text: string;
}

export interface Message<T extends TextContent = TextContent> {
  id: string;
  user: User;
  content: T;
  timestamp: Date;
  flagged: boolean;
  language: Language;
}

export type MessagePreview = Pick<Message, "id" | "content" | "timestamp">;
export type NewMessage = Omit<Message, "id" | "timestamp" | "flagged">;
export type PartialUser = Partial<User>;

export interface Classroom {
  id: string;
  name: string;
  language: Language;
  emoji: string;
}

export interface FilterResult {
  passed: boolean;
  reason?: string;
  cleaned: string;
}

export interface ApiResponse<T> {
  data: T;
  ok: boolean;
  error?: string;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function isTeacher(user: User): user is User & { role: "teacher" } {
  return user.role === "teacher";
}

export function isFlagged<T extends TextContent>(msg: Message<T>): boolean {
  return msg.flagged;
}
