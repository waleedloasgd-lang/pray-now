import { Header } from "@/components/layout/header";
import { PrayerTimesCard } from "@/components/prayer-times-card";
import { DailyDuaCard } from "@/components/daily-dua-card";
import { QiblaCard } from "@/components/qibla-card";
import { AiDuaCard } from "@/components/ai-dua-card";
import { SettingsCard } from "@/components/settings-card";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <PrayerTimesCard />
          <DailyDuaCard />
          <QiblaCard />
        </div>
        <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-2">
           <AiDuaCard />
           <SettingsCard />
        </div>
      </main>
    </div>
  );
}
