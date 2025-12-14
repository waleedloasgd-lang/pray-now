// This file is no longer used for the main AI logic, 
// as it has been replaced by the more advanced src/ai/ai-dua-suggestion.ts.
// It is kept here as a fallback or for reference purposes.

export async function suggestDua(prompt: string): Promise<string> {
  console.log(`AI received prompt: "${prompt}"`);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  if (!prompt || prompt.trim().length < 3) {
    return "الرجاء وصف شعورك أو حالتك بشكل أفضل، وسأقترح لك دعاءً مناسبًا.";
  }

  const lowerCasePrompt = prompt.toLowerCase();
  
  if (lowerCasePrompt.includes("sad") || lowerCasePrompt.includes("grief") || lowerCasePrompt.includes("حزين")) {
    return "للحزن، يمكنك أن تقول: 'اللهم إني أعوذ بك من الهم والحزن...' هذا الدعاء يطلب القوة والفرج من الكرب.";
  }
  if (lowerCasePrompt.includes("thankful") || lowerCasePrompt.includes("grateful") || lowerCasePrompt.includes("ممتن")) {
    return "للتعبير عن الامتنان، يمكنك أن تقول: 'الحمد لله الذي بنعمته تتم الصالحات'. إنها طريقة جميلة لشكر الله على نعمه.";
  }
  if (lowerCasePrompt.includes("worried") || lowerCasePrompt.includes("anxious") || lowerCasePrompt.includes("قلق")) {
    return "للقلق، فكر في هذا الدعاء: 'حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم'.";
  }

  return "دعاء قوي وشامل هو: 'ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار'.";
}
