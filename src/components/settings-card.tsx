"use client";

import * as React from "react";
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
import { Settings, Volume2, Loader, BellRing } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateAdhanAudioAction } from "@/app/actions";
import { Switch } from "./ui/switch";

export function SettingsCard() {
  const { toast } = useToast();
  const [selectedMuezzin, setSelectedMuezzin] =
    React.useState("mishary-rashed");
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [audio, setAudio] = React.useState<HTMLAudioElement | null>(null);
  const [notificationPermission, setNotificationPermission] = React.useState("default");

  React.useEffect(() => {
    if ("Notification" in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const handleRequestNotificationPermission = () => {
    if (!("Notification" in window)) {
      toast({
        title: "غير مدعوم",
        description: "متصفحك لا يدعم الإشعارات.",
        variant: "destructive",
      });
      return;
    }

    if (Notification.permission === "granted") {
        toast({
            title: "تم التفعيل",
            description: "الإشعارات مفعلة بالفعل.",
        });
        return;
    }

    Notification.requestPermission().then((permission) => {
      setNotificationPermission(permission);
      if (permission === "granted") {
        toast({
          title: "تم التفعيل بنجاح!",
          description: "ستتلقى إشعارات قبل أوقات الصلاة.",
        });
        new Notification("أهلاً بك في إشعارات صلاتي!", {
            body: "تم تفعيل الإشعارات بنجاح.",
            icon: '/icons/icon-192x192.png'
        });
      } else {
        toast({
          title: "تم رفض الإذن",
          description: "لن تتمكن من استقبال إشعارات الصلاة.",
          variant: "destructive",
        });
      }
    });
  };

  const handlePlaySound = async () => {
    setIsPlaying(true);
    toast({
      title: "جاري إنشاء الصوت...",
      description: "قد يستغرق هذا بضع لحظات.",
    });

    const result = await generateAdhanAudioAction({ muezzin: selectedMuezzin });

    setIsPlaying(false);

    if (result.error) {
      toast({
        title: "خطأ",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.audioDataUri) {
      if (audio) {
        audio.pause();
      }
      const newAudio = new Audio(result.audioDataUri);
      setAudio(newAudio);
      newAudio.play();
      newAudio.onended = () => setAudio(null);
      toast({
        title: "تم تشغيل الصوت",
        description: `عينة لصوت الأذان.`,
      });
    }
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
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="adhan-sound">صوت المؤذن</Label>
          <div className="flex items-center gap-2">
            <Select
              defaultValue={selectedMuezzin}
              onValueChange={setSelectedMuezzin}
              dir="rtl"
            >
              <SelectTrigger id="adhan-sound" className="flex-grow">
                <SelectValue placeholder="اختر المؤذن" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mishary-rashed">
                  مشاري راشد العفاسي
                </SelectItem>
                <SelectItem value="abdul-basit">
                  عبد الباسط عبد الصمد
                </SelectItem>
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
              disabled={isPlaying || !!audio}
              aria-label="تشغيل عينة صوتية"
            >
              {isPlaying ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notifications">إشعارات الصلاة</Label>
           <div className="flex items-center justify-between rounded-lg border p-3">
              <div className="space-y-0.5">
                  <p className="text-sm font-medium">تفعيل تنبيهات الصلاة</p>
                  <p className="text-xs text-muted-foreground">
                      {notificationPermission === 'granted' && 'ستتلقى إشعارًا قبل دقيقتين من كل صلاة.'}
                      {notificationPermission === 'denied' && 'الإشعارات معطلة. يرجى تفعيلها من إعدادات المتصفح.'}
                      {notificationPermission === 'default' && 'اضغط لتفعيل الإشعارات قبل الصلاة.'}
                  </p>
              </div>
              <Button onClick={handleRequestNotificationPermission} size="sm" disabled={notificationPermission === 'denied'}>
                  <BellRing className="ml-2 h-4 w-4"/>
                  {notificationPermission === 'granted' ? 'مُفعّلة' : 'تفعيل'}
              </Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
