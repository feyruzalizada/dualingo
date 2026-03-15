import { NextRequest, NextResponse } from "next/server";
import { messageSchema } from "@/lib/schemas";
import { filterContent } from "@/lib/filter";
import type { ApiResponse, Message } from "@/lib/types";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = messageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<null>>(
      { data: null, ok: false, error: parsed.error.issues[0].message },
      { status: 400 }
    );
  }

  const filter = filterContent(parsed.data.text);

  if (!filter.passed) {
    return NextResponse.json<ApiResponse<null>>(
      { data: null, ok: false, error: filter.reason },
      { status: 422 }
    );
  }

  const msg: Partial<Message> = {
    id: Date.now().toString(),
    content: { text: parsed.data.text },
    timestamp: new Date(),
    flagged: false,
    language: parsed.data.language,
  };

  return NextResponse.json<ApiResponse<Partial<Message>>>(
    { data: msg, ok: true },
    { status: 201 }
  );
}
