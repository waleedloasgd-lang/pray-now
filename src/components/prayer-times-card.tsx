"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { prayerTimes, type Prayer } from "@/lib/prayer-times";
import { Clock, Sunrise, Sunset, Bell, MoonStar, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, parse } from "date-fns";

const prayerIcons: { [key: string]: React.ElementType } = {
  Fajr: MoonStar,
  Sunrise: Sunrise,
  Dhuhr: Sun,
  Asr: Sun,
  Maghrib: Sunset,
  Isha: MoonStar,
};

export function PrayerTimesCard() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000 * 60); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const today = new Date();
  const prayerDateObjects = prayerTimes.map((prayer) => ({
    ...prayer,
    date: parse(prayer.time, "HH:mm", today),
  }));

  const nextPrayerIndex = prayerDateObjects.findIndex(
    (prayer) => prayer.date > now
  );
  
  const nextPrayer = nextPrayerIndex !== -1 ? prayerDateObjects[nextPrayerIndex] : prayerDateObjects[0];

  const timeToNextPrayer = nextPrayer ? format(nextPrayer.date, "HH:mm") : "N/A";
  const nextPrayerName = nextPrayer ? nextPrayer.name : "الفجر";
  
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          أوقات الصلاة
        </CardTitle>
        <CardDescription>
          الصلاة التالية: {nextPrayerName} الساعة {timeToNextPrayer}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-3">
          {prayerTimes.map((prayer, index) => {
            const isNext = prayer.name === nextPrayer?.name;
            const Icon = prayerIcons[prayer.name] || Clock;
            return (
              <li
                key={prayer.name}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg transition-all",
                  isNext
                    ? "bg-primary/10 text-primary-foreground shadow-sm ring-2 ring-accent"
                    : "bg-secondary/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      isNext ? "text-accent" : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "font-medium",
                      isNext ? "text-primary font-bold" : "text-foreground"
                    )}
                  >
                    {prayer.name}
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono text-lg",
                    isNext ? "text-primary font-bold" : "text-muted-foreground"
                  )}
                >
                  {prayer.time}
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
