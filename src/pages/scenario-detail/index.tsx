import { PageLayout } from "@/components/Layout/PageLayout";
import { useRoute } from "preact-iso";

import React from "react";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ChevronLeft,
  Copy,
  CheckCircle2,
  Shield,
  AlertCircle,
  Lightbulb,
  Type,
} from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";

// Stub navigate function
const navigate = (path: string) => {
  console.log(`Navigate to: ${path}`);
};

// Mock scenario data
const scenarioData: Record<
  string,
  {
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    quickRights: string[];
    scripts: string[];
    conditionals: { heading: string; steps: string[] }[];
    facts: string[];
  }
> = {
  door: {
    title: "Someone at the door",
    subtitle: "2-minute essentials for this situation",
    icon: <Shield className="h-8 w-8 text-primary" />,
    quickRights: [
      "You have the right to remain silent",
      "You can refuse to let them in without a warrant",
      "You can ask to see identification and a warrant",
      "Do not sign anything without reading it",
      "You can request a lawyer at any time",
      "Keep your hands visible and stay calm",
    ],
    scripts: [
      "I do not consent to a search.",
      "I want to speak to a lawyer.",
      "Am I free to go?",
      "I do not answer questions without my lawyer present.",
      "I want to see your warrant.",
    ],
    conditionals: [
      {
        heading: "If they say they have a warrant",
        steps: [
          "Ask to see it in writing",
          "Read it carefully",
          "Note the date and what it authorizes",
          "Still do not consent beyond what the warrant says",
        ],
      },
      {
        heading: "If they ask for permission to enter",
        steps: [
          "You can say no",
          'Say it clearly: "I do not consent"',
          "Do not physically block the door",
          "They may only enter with a warrant or emergency",
        ],
      },
      {
        heading: "If they want to search you or your belongings",
        steps: [
          'Say clearly: "I do not consent to a search"',
          "Do not physically resist",
          "Keep track of what they look at",
          "Ask if you are being arrested",
        ],
      },
      {
        heading: "If they arrest you",
        steps: [
          "Stay calm and comply with physical orders",
          'Say: "I want to speak to a lawyer"',
          "Do not answer questions",
          "Repeat if they ask again",
        ],
      },
    ],
    facts: [
      "Police need a warrant signed by a judge to enter your home in most situations.",
      "You can refuse to answer questions and request a lawyer.",
      "Remaining silent cannot be used against you in court.",
      "Keep your hands visible and do not make sudden movements.",
      "Document the date, time, names, and badge numbers of officers.",
    ],
  },
  public: {
    title: "Stopped in public",
    subtitle: "2-minute essentials for this situation",
    icon: <Shield className="h-8 w-8 text-primary" />,
    quickRights: [
      "Police need reasonable suspicion to stop you",
      "You must provide your ID if asked",
      "You can refuse to answer other questions",
      "You can refuse searches without consent",
      "Stay calm and do not resist",
    ],
    scripts: [
      "I do not answer questions without my lawyer.",
      "I do not consent to a search.",
      "Am I free to leave?",
      "I want to speak to a lawyer.",
    ],
    conditionals: [
      {
        heading: "If asked for identification",
        steps: [
          "You must provide a valid ID if asked",
          "Provide calmly without arguing",
          "Keep your hands visible",
        ],
      },
      {
        heading: "If they ask to search you",
        steps: [
          'Say clearly: "I do not consent to a search"',
          "Do not physically resist if they search anyway",
          "Say this even if you have nothing to hide",
        ],
      },
    ],
    facts: [
      "Stopping to talk to police is different from being arrested.",
      'You can ask "Am I free to leave?" to clarify your status.',
      "Refusing to answer questions is a protected right.",
    ],
  },
  work: {
    title: "At work",
    subtitle: "2-minute essentials for this situation",
    icon: <Shield className="h-8 w-8 text-primary" />,
    quickRights: [
      "Know your workplace rights and policies",
      "Report unsafe conditions",
      "Request accommodations for disabilities",
      "Organize with coworkers",
      "Document any violations",
    ],
    scripts: [
      "I want to file a formal complaint about this.",
      "I need reasonable accommodations for my disability.",
      "I want to speak with a union representative.",
      "I want this conversation documented.",
    ],
    conditionals: [
      {
        heading: "If you face discrimination",
        steps: [
          "Document dates, times, and witnesses",
          "Report to HR in writing",
          "Keep copies of all documentation",
          "Consider contacting the EEOC",
        ],
      },
    ],
    facts: [
      "You have the right to a safe workplace.",
      "Retaliation for reporting violations is illegal.",
      "Some workplaces are covered by union contracts.",
    ],
  },
  vehicle: {
    title: "In a vehicle",
    subtitle: "2-minute essentials for this situation",
    icon: <Shield className="h-8 w-8 text-primary" />,
    quickRights: [
      "Police need probable cause to search your vehicle",
      "You must provide license, registration, and insurance",
      "You can refuse searches without consent",
      "Stay calm and keep hands visible",
      "Document badge numbers and agency names",
    ],
    scripts: [
      "I do not consent to a search.",
      "I want to speak to a lawyer.",
      "I do not answer questions about where I am going.",
      "Am I free to go?",
    ],
    conditionals: [
      {
        heading: "If asked to step out of the vehicle",
        steps: [
          "Comply calmly",
          "Keep hands visible",
          "Do not make sudden movements",
        ],
      },
      {
        heading: "If they ask to search your vehicle",
        steps: [
          'Say: "I do not consent to a search"',
          "Say this even if you feel pressured",
          "Do not physically interfere",
        ],
      },
    ],
    facts: [
      "You must provide documents but nothing more.",
      "Consent to a search can be used against you.",
      "Traffic stops must end within a reasonable time for the stop purpose.",
    ],
  },
  detained: {
    title: "Detained or in custody",
    subtitle: "2-minute essentials for this situation",
    icon: <Shield className="h-8 w-8 text-primary" />,
    quickRights: [
      "You have the right to remain silent",
      "You have the right to a lawyer",
      "Police must tell you your rights (Miranda rights)",
      "Do not sign anything without reading it",
      "You can request to speak to a lawyer at any time",
    ],
    scripts: [
      "I want to speak to a lawyer.",
      "I do not answer questions without my lawyer present.",
      "I want to remain silent.",
      "I want to speak to a lawyer.",
    ],
    conditionals: [
      {
        heading: "If police try to question you",
        steps: [
          'Repeat: "I want to speak to a lawyer"',
          "Do not answer any questions",
          "Stay calm and composed",
        ],
      },
      {
        heading: "If they tell you that you must talk",
        steps: [
          "This is not true",
          "Calmly repeat you want a lawyer",
          "Do not let pressure change your mind",
        ],
      },
    ],
    facts: [
      "Anything you say without a lawyer can be used against you.",
      "You do not have to agree to a search of your property.",
      "Your silence cannot be used against you in court.",
    ],
  },
  help: {
    title: "Helping someone else",
    subtitle: "2-minute essentials for this situation",
    icon: <Shield className="h-8 w-8 text-primary" />,
    quickRights: [
      "You can document what you see (video/photos)",
      "You can provide your name and contact info",
      "You do not have to answer questions about others",
      "Stay a safe distance and do not interfere",
      "Preserve evidence by documenting details",
    ],
    scripts: [
      "I am recording for safety and documentation.",
      "I am a witness and want to provide my information.",
      "I do not answer questions about other people.",
    ],
    conditionals: [
      {
        heading: "If police ask what you saw",
        steps: [
          "You can provide basic facts you witnessed",
          "You can give your name and contact info",
          "You can request a lawyer if you are accused of something",
        ],
      },
    ],
    facts: [
      "You have the right to document police activity in public.",
      "Interfering with police can result in arrest.",
      "Witness statements can be important evidence.",
    ],
  },
};

export function ScenarioDetailPage() {
  const { params } = useRoute();
  const scenarioId = params.id;
  const scenario = scenarioData[scenarioId] || scenarioData.door;

  const { largeTextMode, toggleLargeTextMode } = useAccessibility();
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  const bodyTextClass = getTextSizeClass("body", largeTextMode);
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const titleClass = getTextSizeClass("title", largeTextMode);

  const handleCopyScript = (script: string) => {
    navigator.clipboard.writeText(script);
    setCopiedScript(script);
    setTimeout(() => setCopiedScript(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur supports-backdrop-filter:bg-card/60">
        <div className="mx-auto max-w-md px-4 py-4 sm:max-w-2xl sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                onClick={() => navigate("/scenarios")}
                className="p-1.5 rounded-md hover:bg-muted transition-colors shrink-0"
                aria-label="Go back"
              >
                <ChevronLeft
                  onClick={() => history.back()}
                  className="h-6 w-6"
                />
              </button>
              <h1
                className={`font-semibold text-foreground truncate ${headingClass}`}
              >
                {scenario.title}
              </h1>
            </div>
            <div className="flex gap-2 items-center shrink-0">
              <Badge
                variant="outline"
                className="text-xs font-medium text-muted-foreground"
              >
                ✓ Offline
              </Badge>
              <button
                onClick={() => toggleLargeTextMode()}
                className="p-1.5 rounded-md hover:bg-muted transition-colors"
                title="Toggle large text mode"
                aria-label="Toggle large text mode"
              >
                <Type className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
        {/* Hero Card */}
        <Card className="mb-8 overflow-hidden border border-border shadow-sm">
          <div className="p-6 flex items-start gap-4">
            {scenario.icon}
            <div className="flex-1">
              <h2 className={`font-bold text-primary ${titleClass}`}>
                Quick Rights
              </h2>
              <p className={`text-muted-foreground mt-1 ${bodyTextClass}`}>
                {scenario.subtitle}
              </p>
              <p className="text-xs text-muted-foreground mt-3">
                Last updated offline
              </p>
            </div>
          </div>
        </Card>

        {/* What to do right now */}
        <section className="mb-8">
          <h2
            className={`font-semibold text-foreground mb-4 flex items-center gap-2 ${headingClass}`}
          >
            <AlertCircle className="h-5 w-5 text-primary shrink-0" />
            What to do right now
          </h2>
          <div className="space-y-3">
            {scenario.quickRights.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg border border-border bg-card flex gap-3 items-start hover:bg-muted/50 transition-colors"
              >
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p
                  className={`text-foreground leading-relaxed ${bodyTextClass}`}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Exact words to say */}
        <section className="mb-8">
          <h2
            className={`font-semibold text-foreground mb-4 flex items-center gap-2 ${headingClass}`}
          >
            <Shield className="h-5 w-5 text-primary shrink-0" />
            Exact words to say
          </h2>
          <div className="space-y-3">
            {scenario.scripts.map((script, idx) => (
              <Card
                key={idx}
                className="p-4 border border-border overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-foreground font-medium leading-relaxed italic ${bodyTextClass}`}
                    >
                      "{script}"
                    </p>
                  </div>
                  <button
                    onClick={() => handleCopyScript(script)}
                    className="p-2 rounded-md hover:bg-muted transition-colors shrink-0"
                    aria-label={`Copy: ${script}`}
                  >
                    {copiedScript === script ? (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    ) : (
                      <Copy className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* If this happens */}
        <section className="mb-8">
          <h2
            className={`font-semibold text-foreground mb-4 flex items-center gap-2 ${headingClass}`}
          >
            <Lightbulb className="h-5 w-5 text-primary shrink-0" />
            If this happens…
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {scenario.conditionals.map((conditional, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="border border-border rounded-lg overflow-hidden"
              >
                <AccordionTrigger
                  className={`px-4 py-3 hover:bg-muted/50 font-semibold text-foreground ${bodyTextClass}`}
                >
                  {conditional.heading}
                </AccordionTrigger>
                <AccordionContent className="px-4 py-4 border-t border-border bg-muted/20">
                  <ul className="space-y-2">
                    {conditional.steps.map((step, stepIdx) => (
                      <li
                        key={stepIdx}
                        className={`flex gap-3 text-foreground leading-relaxed ${bodyTextClass}`}
                      >
                        <span className="text-primary font-bold shrink-0">
                          {stepIdx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Know this (quick facts) */}
        <section className="mb-8">
          <h2
            className={`font-semibold text-foreground mb-4 flex items-center gap-2 ${headingClass}`}
          >
            <Shield className="h-5 w-5 text-primary shrink-0" />
            Know this (quick facts)
          </h2>
          <div className="space-y-2">
            {scenario.facts.map((fact, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg border border-border bg-card text-foreground leading-relaxed"
              >
                <p className={`${bodyTextClass}`}>
                  <span className="text-primary font-bold mr-2">•</span>
                  {fact}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Button
            variant="outline"
            onClick={() => navigate("/resources")}
            className={`flex-1 border-border hover:bg-muted ${bodyTextClass}`}
          >
            More details
          </Button>
          <Button
            onClick={() => navigate("/quick-rights")}
            className={`flex-1 bg-primary text-primary-foreground hover:bg-primary/90 ${bodyTextClass}`}
          >
            Emergency checklist
          </Button>
        </div>
      </main>
    </div>
  );
}
