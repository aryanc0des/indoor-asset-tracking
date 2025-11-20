import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface DistanceDisplayProps {
  distance: number | null | undefined;
}

export const DistanceDisplay = ({ distance }: DistanceDisplayProps) => {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (distance !== null && distance !== undefined) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 600);
      return () => clearTimeout(timer);
    }
  }, [distance]);

  if (distance === null || distance === undefined) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <Loader2 className="w-8 h-8 text-primary animate-spin mb-3" />
        <p className="text-lg text-muted-foreground">Waiting for ESP32 data...</p>
      </div>
    );
  }

  return (
    <div className={`text-center transition-all ${pulse ? 'scale-105' : ''}`}>
      <div className="relative">
        <p className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          {distance.toFixed(2)}
        </p>
        <p className="text-2xl text-muted-foreground mt-2">meters</p>
        {pulse && (
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
        )}
      </div>
    </div>
  );
};