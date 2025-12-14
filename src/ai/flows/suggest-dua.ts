// This is a mock AI flow to simulate GenAI functionality.
// In a real application, this would interact with a GenAI model.

export async function suggestDua(prompt: string): Promise<string> {
  console.log(`AI received prompt: "${prompt}"`);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  if (!prompt || prompt.trim().length < 3) {
    return "Please describe your feelings or situation more, and I can suggest a fitting Dua for you.";
  }

  const lowerCasePrompt = prompt.toLowerCase();
  
  if (lowerCasePrompt.includes("sad") || lowerCasePrompt.includes("grief")) {
    return "For sadness, you might recite: 'Allahumma inni a'udhu bika minal-hammi wal-hazan...' (O Allah, I seek refuge in You from anxiety and sorrow...). This Dua seeks strength and relief from distress.";
  }
  if (lowerCasePrompt.includes("thankful") || lowerCasePrompt.includes("grateful")) {
    return "To express gratitude, you can say: 'Alhamdulillahilladhi bi ni'matihi tatimmus-salihat' (Praise is to Allah, by Whose grace good deeds are completed). It is a beautiful way to thank Allah for His blessings.";
  }
  if (lowerCasePrompt.includes("worried") || lowerCasePrompt.includes("anxious")) {
    return "For anxiety, consider this Dua: 'HasbiyAllahu la ilaha illa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul- 'Arshil-'Azim' (Allah is sufficient for me. There is none worthy of worship but Him. I have placed my trust in Him, He is Lord of the Majestic Throne).";
  }

  return "A powerful and comprehensive Dua is: 'Rabbana atina fi d-dunya hasanatan wa fi l-akhirati hasanatan wa qina adhaba n-nar' (Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire).";
}
