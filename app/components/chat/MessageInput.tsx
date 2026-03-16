"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { messageSchema, type MessageFormValues } from "@/lib/schemas";
import type { Language } from "@/lib/types";

interface Props {
  language: Language;
  onSend: (text: string) => Promise<void>;
  sending: boolean;
}

export function MessageInput({ language, onSend, sending }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MessageFormValues>({
    resolver: zodResolver(messageSchema),
    defaultValues: { text: "", language },
  });

  const onSubmit = async (values: MessageFormValues) => {
    await onSend(values.text);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 border-t border-gray-100">
      <input type="hidden" {...register("language")} value={language} />

      <div className="flex gap-2 items-center">
        <div className="flex-1">
          <input
            {...register("text")}
            placeholder={`Write a message in ${language}...`}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-400 transition"
            autoComplete="off"
          />
          {errors.text && (
            <p className="text-xs text-red-400 mt-1 ml-1">{errors.text.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={sending}
          className="px-5 py-2.5 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-semibold rounded-xl text-sm transition"
        >
          {sending ? "..." : "Send"}
        </button>
      </div>
    </form>
  );
}
