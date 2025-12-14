"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Bot, Sparkles, Send } from "lucide-react";
import { suggestDuaAction } from "@/app/actions";

const initialState = {
  prompt: "",
  suggestion: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Sparkles className="ml-2 h-4 w-4 animate-spin" />
          جار التفكير...
        </>
      ) : (
        <>
          <Send className="ml-2 h-4 w-4" />
          اقترح دعاء
        </>
      )}
    </Button>
  );
}

export function AiDuaCard() {
  const [state, formAction] = useActionState(suggestDuaAction, initialState);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            مساعد الدعاء الذكي
          </CardTitle>
          <CardDescription>
            صف شعورك، وسيقترح عليك الذكاء الاصطناعي دعاءً مناسبًا.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            name="prompt"
            placeholder="مثال: 'أشعر بالقلق بشأن امتحاناتي' أو 'أنا ممتن لهذا اليوم الرائع'"
            rows={3}
            required
            aria-label="صف شعورك"
          />
          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          {state.suggestion && (
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 space-y-3">
              <p className="text-lg font-bold text-primary">{state.suggestion.reason}</p>
              <p className="text-xl font-headline" lang="ar" dir="rtl">{state.suggestion.duaText}</p>
              <p className="text-sm italic text-muted-foreground">{state.suggestion.duaTransliteration}</p>
              <p className="text-sm">{state.suggestion.duaMeaning}</p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
