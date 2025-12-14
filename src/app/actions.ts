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
      error: "Please enter a few words describing your feelings.",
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
      error: "An unexpected error occurred. Please try again.",
    };
  }
}
