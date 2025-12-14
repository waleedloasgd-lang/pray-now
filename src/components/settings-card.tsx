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
    toast({
      title: "الميزة قيد التطوير",
      description: "سيتم إضافة تشغيل الصوت للأذان قريبًا!",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          الإعدادات
        </CardTitle>
        <CardDescription>قم بتخصيص تجربتك في التطبيق.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="adhan-sound">صوت المؤذن</Label>
          <div className="flex items-center gap-2">
            <Select defaultValue="mishary-rashed">
              <SelectTrigger id="adhan-sound" className="flex-grow">
                <SelectValue placeholder="اختر المؤذن" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mishary-rashed">مشاري راشد العفاسي</SelectItem>
                <SelectItem value="abdul-basit">عبد الباسط عبد الصمد</SelectItem>
                <SelectItem value="makkah">أذان الحرم المكي</SelectItem>
                <SelectItem value="madinah">أذان الحرم المدني</SelectItem>
                <SelectItem value="al-aqsa">أذان المسجد الأقصى</SelectItem>
                <SelectItem value="egypt">أذان مصر</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              onClick={handlePlaySound}
              aria-label="تشغيل عينة صوتية"
            >
              <Volume2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
