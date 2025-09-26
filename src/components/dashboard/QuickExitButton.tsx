"use client";

import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function QuickExitButton() {
  const handleExit = () => {
    window.location.href = "https://www.google.com/search?q=weather";
  };
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            onClick={handleExit}
            variant="ghost"
            size="icon"
            className="fixed bottom-4 right-4 z-40 h-12 w-12 rounded-full bg-card shadow-lg hover:bg-secondary"
            aria-label="Quick Exit"
          >
            <XCircle className="h-6 w-6" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left" align="center">
          <p>Quick Exit to a safe page</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
