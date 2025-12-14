
"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BookOpen } from "lucide-react";
import { dailyDuas } from "@/lib/daily-duas";
import { useState, useEffect } from "react";

export function DailyDuaCard() {
  const image = PlaceHolderImages.find((img) => img.id === "dua-card-bg");
  
  const [randomDua, setRandomDua] = useState({
    ar: "",
    transliteration: "",
    translation: "",
    source: "",
  });

  useEffect(() => {
    // This runs only on the client, after hydration
    setRandomDua(dailyDuas[Math.floor(Math.random() * dailyDuas.length)]);
  }, []);


  return (
    <Card className="relative overflow-hidden flex flex-col justify-end group">
       {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          data-ai-hint={image.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="relative z-10 p-0 text-white flex flex-col justify-end flex-grow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            دعاء اليوم
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                { randomDua.ar ? (
                  <>
                    <p className="text-2xl text-right font-headline leading-relaxed" lang="ar" dir="rtl">
                      {randomDua.ar}
                    </p>
                    <div>
                        <p className="text-sm font-light text-gray-300 italic text-right">
                            {randomDua.transliteration}
                        </p>
                        <p className="text-sm mt-2 text-gray-200 text-right">
                           {randomDua.translation}
                        </p>
                        <p className="text-xs mt-2 text-gray-400 text-right">
                           {randomDua.source}
                        </p>
                    </div>
                  </>
                ) : (
                  <p>Loading...</p>
                )}
            </div>
        </CardContent>
      </div>
    </Card>
  );
}
