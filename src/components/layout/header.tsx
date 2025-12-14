import { Moon } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50 shadow-sm">
      <div className="flex items-center gap-2">
        <Moon className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          Salati Reminder
        </h1>
      </div>
    </header>
  );
}
