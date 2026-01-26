"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Shield as ShieldIcon,
  DoorOpen as DoorOpenIcon,
  Users as UsersIcon,
  Briefcase as BriefcaseIcon,
  Car as CarIcon,
  HandHelping as HandHelpingIcon,
  AlertTriangle as AlertTriangleIcon,
  Home as HomeIcon,
  Grid2X2 as Grid2X2Icon,
  BookOpen as BookOpenIcon,
  Settings as SettingsIcon,
  Type as TypeIcon,
} from "lucide-react";

// Stub navigate function
const navigate = (path: string) => {
  console.log(`Navigate to: ${path}`);
  // In a real app, use router.push(path)
};

const scenarios = [
  {
    id: "door",
    title: "Someone at the door",
    hint: "Know your rights",
    icon: DoorOpenIcon,
  },
  {
    id: "public",
    title: "Stopped in public",
    hint: "What to do",
    icon: UsersIcon,
  },
  {
    id: "work",
    title: "At work",
    hint: "Your workplace rights",
    icon: BriefcaseIcon,
  },
  {
    id: "vehicle",
    title: "In a vehicle",
    hint: "Traffic stops & more",
    icon: CarIcon,
  },
  {
    id: "detained",
    title: "Detained / custody",
    hint: "Your rights matter",
    icon: AlertTriangleIcon,
  },
  {
    id: "help",
    title: "Helping someone else",
    hint: "Be a good witness",
    icon: HandHelpingIcon,
  },
];

function BottomNav({
  activeTab,
}: {
  activeTab: "home" | "scenarios" | "quick-rights" | "resources" | "settings";
}) {
  const navItems = [
    { id: "home", label: "Home", icon: HomeIcon, path: "/" },
    { id: "scenarios", label: "Scenarios", icon: Grid2X2Icon, path: "/scenarios" },
    {
      id: "quick-rights",
      label: "Quick Rights",
      icon: ShieldIcon,
      path: "/quick-rights",
    },
    { id: "resources", label: "Resources", icon: BookOpenIcon, path: "/resources" },
    {
      id: "settings",
      label: "Settings",
      icon: SettingsIcon,
      path: "/settings",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card shadow-lg safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center flex-1 py-3 px-2 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function HomePage() {
  const [largeTextMode, setLargeTextMode] = useState(false);

  const baseTextClass = largeTextMode ? "text-lg" : "text-base";
  const headingClass = largeTextMode ? "text-2xl" : "text-xl";
  const titleClass = largeTextMode ? "text-xl" : "text-lg";

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="mx-auto max-w-md px-4 py-4 sm:max-w-2xl sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h1 className={`font-semibold text-foreground ${headingClass}`}>
                Know Your Rights
              </h1>
            </div>
            <div className="flex gap-2 items-center">
              <Badge
                variant="outline"
                className="text-xs font-medium text-muted-foreground"
              >
                ✓ Offline
              </Badge>
              <button
                onClick={() => setLargeTextMode(!largeTextMode)}
                className="p-1.5 rounded-md hover:bg-muted transition-colors"
                title="Toggle large text mode"
                aria-label="Toggle large text mode"
              >
                <TypeIcon className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
        {/* Primary CTA */}
        <Card className="mb-8 overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow">
          <button
            onClick={() => navigate("/quick-rights")}
            className="w-full p-6 flex items-start gap-4 hover:bg-muted/30 transition-colors text-left active:bg-muted/50"
          >
            <ShieldIcon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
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

        {/* Scenarios Section */}
        <div className="mb-6">
          <h2 className={`font-semibold text-foreground mb-4 ${headingClass}`}>
            What&apos;s happening right now?
          </h2>

          {/* Scenario Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 mb-4">
            {scenarios.map((scenario) => {
              const Icon = scenario.icon;
              return (
                <button
                  key={scenario.id}
                  onClick={() => navigate(`/scenarios/${scenario.id}`)}
                  className="h-auto min-h-14 p-4 rounded-lg border border-border bg-card text-left hover:bg-muted hover:border-primary transition-all active:bg-muted/70 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 flex flex-col gap-3"
                >
                  <Icon className="h-6 w-6 text-primary" />
                  <div>
                    <p
                      className={`font-semibold text-foreground ${baseTextClass}`}
                    >
                      {scenario.title}
                    </p>
                    <p
                      className={`text-muted-foreground text-xs sm:text-sm mt-1`}
                    >
                      {scenario.hint}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Secondary CTA */}
          <Button
            variant="ghost"
            onClick={() => navigate("/scenarios")}
            className="w-full text-primary hover:text-primary hover:bg-transparent border-b border-primary/20 rounded-none justify-center py-3 font-medium"
          >
            Browse all scenarios →
          </Button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab="home" />
    </div>
  );
}
