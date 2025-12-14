"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navigation, Compass as CompassIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type PermissionState = "prompt" | "granted" | "denied";

export function QiblaCard() {
  const [heading, setHeading] = useState<number | null>(null);
  const [permissionState, setPermissionState] =
    useState<PermissionState>("prompt");
  const { toast } = useToast();

  const handleOrientation = (event: DeviceOrientationEvent) => {
    if (event.webkitCompassHeading) {
      // iOS
      setHeading(event.webkitCompassHeading);
    } else if (event.alpha !== null) {
      // Android
      setHeading(360 - event.alpha);
    }
  };

  const requestPermission = async () => {
    // iOS 13+ requires explicit permission for DeviceOrientationEvent
    if (
      typeof (DeviceOrientationEvent as any).requestPermission === "function"
    ) {
      try {
        const status = await (
          DeviceOrientationEvent as any
        ).requestPermission();
        if (status === "granted") {
          setPermissionState("granted");
          window.addEventListener("deviceorientation", handleOrientation);
        } else {
          setPermissionState("denied");
          toast({
            title: "Permission Denied",
            description: "Compass access is needed to show the Qibla direction.",
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Error requesting device orientation permission:", error);
        setPermissionState("denied");
      }
    } else {
      // For other browsers, permission is usually granted by default or handled by browser settings
      setPermissionState("granted");
      window.addEventListener("deviceorientation", handleOrientation);
    }
  };

  useEffect(() => {
    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);

  const qiblaDirection = 120; // Mock Qibla direction (degrees from North)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CompassIcon className="h-5 w-5 text-primary" />
          Qibla Direction
        </CardTitle>
        <CardDescription>Find the direction to the Kaaba.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4 text-center h-full min-h-[250px]">
        {permissionState === "prompt" && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground">
              Allow access to your device's compass to find the Qibla.
            </p>
            <Button onClick={requestPermission}>Activate Compass</Button>
          </div>
        )}
        {permissionState === "denied" && (
          <p className="text-destructive">
            Compass access was denied. Please enable it in your browser
            settings.
          </p>
        )}
        {permissionState === "granted" && (
          <>
            {heading !== null ? (
              <div
                className="relative w-40 h-40 rounded-full bg-secondary/50 border-4 border-primary/20 flex items-center justify-center transition-transform duration-500"
                style={{ transform: `rotate(${-heading}deg)` }}
              >
                <div className="absolute top-0 -mt-2 text-xs font-bold text-primary">N</div>
                <div className="absolute bottom-0 -mb-2 text-xs font-bold">S</div>
                <div className="absolute left-0 -ml-2 text-xs font-bold">W</div>
                <div className="absolute right-0 -mr-2 text-xs font-bold">E</div>
                <Navigation
                  className="w-12 h-12 text-primary transition-transform duration-500 fill-primary"
                  style={{ transform: `rotate(${qiblaDirection}deg)` }}
                />
              </div>
            ) : (
              <p className="text-muted-foreground">Calibrating compass...</p>
            )}
            <p className="text-sm text-muted-foreground">
              Point the top of your device towards the Kaaba icon.
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
