export type Prayer = {
  name: string;
  time: string; // 24-hour format
};

export const prayerTimes: Prayer[] = [
  { name: "الفجر", time: "04:57" },
  { name: "الشروق", time: "06:29" },
  { name: "الظهر", time: "12:53" },
  { name: "العصر", time: "16:29" },
  { name: "المغرب", time: "19:17" },
  { name: "العشاء", time: "20:43" },
];
