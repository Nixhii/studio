"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PhoneCall, MessageSquare, ShieldQuestion } from "lucide-react";
import { FakeCallScreen } from "./FakeCallScreen";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";

export function SafetyToolsCard() {
  const [showFakeCall, setShowFakeCall] = useState(false);
  const { toast } = useToast();

  const handleFakeMessage = () => {
    toast({
      title: (
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <span className="font-semibold">New Message from Mom</span>
        </div>
      ),
      description: "Just checking in, are you almost home? Dinner's ready!",
      duration: 5000,
      action: <ToastAction altText="Reply">Reply</ToastAction>,
    });
  };

  return (
    <>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <ShieldQuestion /> Deterrent Tools
          </CardTitle>
          <CardDescription>Simulate events to create a safe exit from uncomfortable situations.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button variant="outline" className="h-16" onClick={() => setShowFakeCall(true)}>
            <PhoneCall className="mr-2 h-5 w-5" />
            Simulate a Call
          </Button>
          <Button variant="outline" className="h-16" onClick={handleFakeMessage}>
            <MessageSquare className="mr-2 h-5 w-5" />
            Simulate a Message
          </Button>
        </CardContent>
      </Card>
      {showFakeCall && <FakeCallScreen onClose={() => setShowFakeCall(false)} />}
    </>
  );
}
