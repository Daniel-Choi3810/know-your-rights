import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { ChevronLeftIcon } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  onBack: () => void;
}

export function BackButton({ onBack }: BackButtonProps) {
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onBack}
      className={cn(
        "w-full mt-4 min-h-11 text-muted-foreground",
        "hover:bg-muted/50 hover:text-foreground",
        "flex items-center justify-center gap-1",
        captionClass,
      )}
    >
      <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
      Back
    </Button>
  );
}
