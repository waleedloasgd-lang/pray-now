"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Settings, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function SettingsCard() {
  const { toast } = useToast();

  const handlePlaySound = () => {
    // In a real app, this would use Tone.js or another audio library
    // to play the selected Adhan sound.
    toast({
      title: "Feature in development",
      description: "Audio playback for Adhan sounds will be added soon!",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          Settings
        </CardTitle>
        <CardDescription>Customize your app experience.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="adhan-sound">Adhan Sound</Label>
          <div className="flex items-center gap-2">
            <Select defaultValue="makkah">
              <SelectTrigger id="adhan-sound" className="flex-grow">
                <SelectValue placeholder="Select Adhan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="makkah">Adhan of Makkah</SelectItem>
                <SelectItem value="madinah">Adhan of Madinah</SelectItem>
                <SelectItem value="egypt">Adhan of Egypt</SelectItem>
                <SelectItem value="fajr">Fajr Adhan (Mishary Rashid)</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              onClick={handlePlaySound}
              aria-label="Play sample sound"
            >
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
