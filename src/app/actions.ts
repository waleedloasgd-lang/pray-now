"use server";

import { suggestDua } from "@/ai/flows/suggest-dua";

interface FormState {
  prompt: string;
  suggestion: string | null;
  error: string | null;
}

export async function suggestDuaAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const prompt = formData.get("prompt");

  if (typeof prompt !== "string" || prompt.length < 3) {
    return {
      prompt: prompt?.toString() || "",
      suggestion: null,
      error: "الرجاء إدخال بضع كلمات تصف شعورك.",
    };
  }

  try {
    const suggestion = await suggestDua(prompt);
    return {
      prompt,
      suggestion,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      prompt,
      suggestion: null,
      error: "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.",
    };
  }
}
