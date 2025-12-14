"use client";

import { useFormState, useFormStatus } from "react-dom";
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
          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
          Thinking...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Suggest a Dua
        </>
      )}
    </Button>
  );
}

export function AiDuaCard() {
  const [state, formAction] = useFormState(suggestDuaAction, initialState);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            AI Dua Suggester
          </CardTitle>
          <CardDescription>
            Describe your feelings, and our AI will suggest a relevant Dua.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            name="prompt"
            placeholder="e.g., 'I am feeling anxious about my exams' or 'I am grateful for a wonderful day'"
            rows={3}
            required
            aria-label="Describe your feelings"
          />
          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          {state.suggestion && (
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-foreground">{state.suggestion}</p>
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
