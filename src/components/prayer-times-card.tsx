"use client";
// Developed by Walid Amr Khayal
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
import { format, parse, subMinutes, isSameMinute, formatISO } from "date-fns";
import { ar } from "date-fns/locale";

const prayerIcons: { [key: string]: React.ElementType } = {
  Fajr: MoonStar,
  Sunrise: Sunrise,
  Dhuhr: Sun,
  Asr: Sun,
  Maghrib: Sunset,
  Isha: MoonStar,
};

const formatTo12Hour = (time: string) => {
  try {
    const date = parse(time, "HH:mm", new Date());
    return format(date, "hh:mm a", { locale: ar });
  } catch (error) {
    console.error("Invalid time format:", time);
    return "وقت غير صالح";
  }
};

type NextPrayerInfo = {
  prayer: Prayer;
  index: number;
};

export function PrayerTimesCard() {
  const [nextPrayerInfo, setNextPrayerInfo] = useState<NextPrayerInfo | null>(
    null
  );
  const [currentTime, setCurrentTime] = useState(new Date());

  // Helper to get sent notifications from localStorage
  const getSentNotifications = (): string[] => {
    if (typeof window === 'undefined') return [];
    const sent = localStorage.getItem("sentPrayerNotifications");
    return sent ? JSON.parse(sent) : [];
  };

  // Helper to add a sent notification to localStorage
  const addSentNotification = (key: string) => {
    if (typeof window === 'undefined') return;
    const sent = getSentNotifications();
    sent.push(key);
    localStorage.setItem("sentPrayerNotifications", JSON.stringify(sent));
  };
  
  // Helper to clear notifications for a new day
  const clearOldNotifications = () => {
    if (typeof window === 'undefined') return;
    const todayKey = format(new Date(), "yyyy-MM-dd");
    const lastCleared = localStorage.getItem("notificationsClearedDate");
    if (lastCleared !== todayKey) {
        localStorage.removeItem("sentPrayerNotifications");
        localStorage.setItem("notificationsClearedDate", todayKey);
    }
  }


  useEffect(() => {
    // Set initial time and clear old notifications on mount
    setCurrentTime(new Date());
    clearOldNotifications();

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000 * 30); // Check every 30 seconds
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const calculateNextPrayerAndNotify = () => {
      const now = new Date();
      const today = new Date();
      const prayerDateObjects = prayerTimes.map((prayer) => ({
        ...prayer,
        date: parse(prayer.time, "HH:mm", today),
      }));

      // Find next prayer
      let nextPrayerIndex = prayerDateObjects.findIndex(
        (prayer) => prayer.date > now && prayer.name !== "الشروق"
      );
      if (nextPrayerIndex === -1) {
        nextPrayerIndex = 0; // Fajr tomorrow
      }
      setNextPrayerInfo({
        prayer: prayerTimes[nextPrayerIndex],
        index: nextPrayerIndex,
      });

      // Handle Notifications
      if (typeof window !== "undefined" && "Notification" in window) {
        if (Notification.permission === "granted") {
          prayerDateObjects.forEach((prayer) => {
            if (prayer.name === "الشروق") return;

            const prayerTime = prayer.date;
            const notificationTime = subMinutes(prayerTime, 2);
            // Unique key for today's prayer notification
            const notificationKey = `${prayer.name}-${format(prayerTime, "yyyy-MM-dd")}`;
            const sentNotifications = getSentNotifications();

            if (isSameMinute(now, notificationTime) && !sentNotifications.includes(notificationKey)) {
              new Notification("تذكير الصلاة", {
                body: `صلاة ${prayer.name} بعد دقيقتين.`,
                icon: "/icons/icon-192x192.png",
                dir: "rtl",
                lang: "ar",
                tag: notificationKey, // Use tag to prevent duplicate notifications if logic runs multiple times
              });
              addSentNotification(notificationKey);
            }
          });
        }
      }
    };

    calculateNextPrayerAndNotify(); // Run on mount and when time changes
    const minuteTimer = setInterval(calculateNextPrayerAndNotify, 1000 * 60); // Re-calculate display every minute
    return () => clearInterval(minuteTimer);

  }, [currentTime]);


  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          أوقات الصلاة (القاهرة)
        </CardTitle>
        <CardDescription>
          {nextPrayerInfo
            ? `الصلاة التالية: ${
                nextPrayerInfo.prayer.name
              } الساعة ${formatTo12Hour(nextPrayerInfo.prayer.time)}`
            : "جاري حساب وقت الصلاة..."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-3">
          {prayerTimes.map((prayer, index) => {
            const isNext =
              index === nextPrayerInfo?.index && prayer.name !== "الشروق";
            const Icon = prayerIcons[prayer.name.replace("ال", "")] || Clock;
            if (prayer.name === "الشروق") return null;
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
                  {formatTo12Hour(prayer.time)}
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
