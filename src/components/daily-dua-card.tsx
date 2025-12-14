import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BookOpen } from "lucide-react";

export function DailyDuaCard() {
  const image = PlaceHolderImages.find((img) => img.id === "dua-card-bg");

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
            Dua of the Day
          </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <p className="text-2xl text-right font-headline leading-relaxed" lang="ar" dir="rtl">
                رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ
                </p>
                <div>
                    <p className="text-sm font-light text-gray-300 italic">
                        Rabbana atina fi d-dunya hasanatan wa fi l-akhirati hasanatan wa qina adhaba n-nar.
                    </p>
                    <p className="text-sm mt-2 text-gray-200">
                        "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire."
                    </p>
                </div>
            </div>
        </CardContent>
      </div>
    </Card>
  );
}
