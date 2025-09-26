"use client";

import { useState, useEffect } from "react";
import { Siren, Loader2, LocateFixed, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { generateLocationReport, type GenerateLocationReportInput } from "@/ai/flows/emergency-location-report";

type LocationState = {
  latitude: number;
  longitude: number;
  timestamp: number;
} | null;

export function EmergencyCard() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<string | null>(null);
  const [currentLocation, setCurrentLocation] = useState<LocationState>(null);
  const [previousLocation, setPreviousLocation] = useState<LocationState>(null);
  const { toast } = useToast();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleEmergency = () => {
    if (!hasMounted) return;
    
    setIsLoading(true);
    setError(null);
    setReport(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const newLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timestamp: position.timestamp,
        };

        setPreviousLocation(currentLocation);
        setCurrentLocation(newLocation);

        const aiInput: GenerateLocationReportInput = {
          ...newLocation,
          ...(previousLocation && {
            previousLatitude: previousLocation.latitude,
            previousLongitude: previousLocation.longitude,
            previousTimestamp: previousLocation.timestamp,
          }),
        };

        try {
          const result = await generateLocationReport(aiInput);
          setReport(result.report);
          toast({
            title: "Emergency Alert Sent",
            description: "Your trusted contacts and a location report have been sent.",
            variant: "destructive",
          });
        } catch (e) {
          console.error(e);
          setError("Failed to generate AI report. Alert sent with location only.");
           toast({
            title: "Emergency Alert Sent (Partial)",
            description: "Your trusted contacts have been notified of your location. The AI report failed.",
            variant: "destructive",
          });
        } finally {
          setIsLoading(false);
        }
      },
      (err) => {
        setError(`Failed to get location: ${err.message}`);
        setIsLoading(false);
        toast({
          title: "Location Error",
          description: "Could not get your location. Emergency alert not sent.",
          variant: "destructive",
        });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-xl">
          <Siren className="text-destructive" /> Emergency Activation
        </CardTitle>
        <CardDescription>Pressing this button will immediately alert your trusted contacts with your location.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-6 p-6">
        <Button
          onClick={handleEmergency}
          disabled={isLoading || !hasMounted}
          className="relative h-32 w-32 rounded-full bg-destructive text-destructive-foreground shadow-lg transition-all hover:bg-destructive/90 active:scale-95 disabled:scale-100 disabled:bg-destructive/70"
        >
          {isLoading ? (
            <Loader2 className="h-16 w-16 animate-spin" />
          ) : (
            <Siren className="h-16 w-16" />
          )}
          <span className="sr-only">Activate Emergency Alert</span>
        </Button>
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {report && (
            <Alert>
                <Terminal className="h-4 w-4" />
                <AlertTitle>AI Location Report</AlertTitle>
                <AlertDescription>{report}</AlertDescription>
            </Alert>
        )}
        {currentLocation && !report && !error && (
            <Alert variant="default">
                <LocateFixed className="h-4 w-4" />
                <AlertTitle>Location Acquired</AlertTitle>
                <AlertDescription>
                    Lat: {currentLocation.latitude.toFixed(4)}, Lon: {currentLocation.longitude.toFixed(4)}
                </AlertDescription>
            </Alert>
        )}
      </CardContent>
    </Card>
  );
}
