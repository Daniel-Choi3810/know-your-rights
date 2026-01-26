import { Card } from "@/components/ui/card";
import { Shield as ShieldIcon } from "lucide-react";

interface QuickRightsCardProps {
  largeTextMode: boolean;
  onNavigate: () => void;
}

export function QuickRightsCard({
  largeTextMode,
  onNavigate,
}: QuickRightsCardProps) {
  const titleClass = largeTextMode ? "text-xl" : "text-lg";
  const baseTextClass = largeTextMode ? "text-lg" : "text-base";

  return (
    <Card className="overflow-hidden border border-border shadow-sm transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={onNavigate}
        className="w-full p-6 flex items-start gap-4 text-left transition-colors hover:bg-muted/30 active:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <ShieldIcon
          className="h-8 w-8 text-primary flex-shrink-0 mt-1"
          aria-hidden="true"
        />
        <div className="flex-1">
          <h2 className={`font-bold text-primary ${titleClass}`}>
            Quick Rights
          </h2>
          <p className={`text-muted-foreground mt-1 ${baseTextClass}`}>
            2-minute essentials when you need them
          </p>
        </div>
      </button>
    </Card>
  );
}
