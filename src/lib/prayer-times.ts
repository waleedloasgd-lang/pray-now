export type Prayer = {
  name: string;
  time: string; // 24-hour format
};

export const prayerTimes: Prayer[] = [
  { name: "الفجر", time: "05:15" },
  { name: "الشروق", time: "06:45" },
  { name: "الظهر", time: "11:58" },
  { name: "العصر", time: "14:50" },
  { name: "المغرب", time: "17:10" },
  { name: "العشاء", time: "18:35" },
];
