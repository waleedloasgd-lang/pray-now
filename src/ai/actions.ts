"use server";

import { suggestDua, SuggestDuaInput } from "@/ai/ai-dua-suggestion";
import { generateAdhanAudio, GenerateAdhanAudioInput } from "@/ai/flows/generate-adhan-audio";

interface SuggestDuaFormState {
  prompt: string;
  suggestion: {
    duaText: string;
    duaMeaning: string;
    duaTransliteration: string;
    reason: string;
  } | null;
  error: string | null;
}

export async function suggestDuaAction(
  prevState: SuggestDuaFormState,
  formData: FormData
): Promise<SuggestDuaFormState> {
  const prompt = formData.get("prompt");

  if (typeof prompt !== "string" || prompt.length < 3) {
    return {
      prompt: prompt?.toString() || "",
      suggestion: null,
      error: "الرجاء إدخال بضع كلمات تصف شعورك.",
    };
  }

  try {
    // Note: The AI flow is what will actually use the context.
    // We are just passing it along here.
    const input: SuggestDuaInput = {
        currentTime: new Date().toLocaleTimeString(),
        currentDate: new Date().toLocaleDateString(),
        emotionalState: prompt,
    };
    const suggestion = await suggestDua(input);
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

interface GenerateAdhanAudioState {
    audioDataUri: string | null;
    error: string | null;
    muezzin: string;
}


export async function generateAdhanAudioAction(input: GenerateAdhanAudioInput): Promise<GenerateAdhanAudioState> {
    try {
        const result = await generateAdhanAudio(input);
        return {
            audioDataUri: result.audioDataUri,
            error: null,
            muezzin: input.muezzin,
        };
    } catch (e) {
        console.error(e);
        return {
            audioDataUri: null,
            error: "حدث خطأ أثناء إنشاء الصوت. يرجى المحاولة مرة أخرى.",
            muezzin: input.muezzin,
        };
    }
}
