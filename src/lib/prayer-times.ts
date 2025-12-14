export type Prayer = {
  name: string;
  time: string;
};

export const prayerTimes: Prayer[] = [
  { name: "Fajr", time: "04:30" },
  { name: "Sunrise", time: "06:05" },
  { name: "Dhuhr", time: "12:45" },
  { name: "Asr", time: "16:20" },
  { name: "Maghrib", time: "19:25" },
  { name: "Isha", time: "20:55" },
];
