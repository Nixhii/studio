"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, PhoneOff } from "lucide-react";

export function FakeCallScreen({ onClose }: { onClose: () => void }) {
  const [time, setTime] = useState("Incoming...");
  const [caller] = useState("Mom");
  const [isAccepted, setIsAccepted] = useState(false);

  useEffect(() => {
    if (!isAccepted) return;

    let seconds = 0;
    const timer = setInterval(() => {
      seconds++;
      const min = Math.floor(seconds / 60);
      const sec = seconds % 60;
      setTime(`${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [isAccepted]);

  const handleAccept = () => {
    setIsAccepted(true);
    setTime("00:00");
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gray-800 text-white p-8 animate-in fade-in-20">
      <div className="text-center mt-16">
        <p className="text-xl">{caller}</p>
        <h1 className="text-4xl font-bold mt-2">{time}</h1>
      </div>

      <div className="text-center">
        <div className="h-32 w-32 rounded-full bg-gray-600 flex items-center justify-center mb-10">
          <p className="text-5xl font-bold">{caller.charAt(0)}</p>
        </div>
      </div>
      
      <div className="flex w-full justify-around items-center">
        {!isAccepted && (
          <Button onClick={handleAccept} variant="secondary" className="flex flex-col h-20 w-20 rounded-full bg-green-500 hover:bg-green-600">
            <Phone className="h-8 w-8" />
            <span>Accept</span>
          </Button>
        )}
        <Button onClick={onClose} variant="destructive" className={`flex flex-col h-20 w-20 rounded-full ${isAccepted ? 'mx-auto' : ''}`}>
          <PhoneOff className="h-8 w-8" />
          <span>{isAccepted ? 'End' : 'Decline'}</span>
        </Button>
      </div>
    </div>
  );
}
