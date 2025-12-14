export type Prayer = {
  name: string;
  time: string;
};

export const prayerTimes: Prayer[] = [
  { name: "الفجر", time: "04:30" },
  { name: "الشروق", time: "06:05" },
  { name: "الظهر", time: "12:45" },
  { name: "العصر", time: "16:20" },
  { name: "المغرب", time: "19:25" },
  { name: "العشاء", time: "20:55" },
];
