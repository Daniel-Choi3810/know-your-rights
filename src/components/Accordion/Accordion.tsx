import { useState } from "preact/hooks";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentChildren } from "preact";

interface AccordionItemProps {
  /** The clickable header/trigger content */
  trigger: ComponentChildren;
  /** The expandable content */
  children: ComponentChildren;
  /** Whether this item starts expanded (uncontrolled mode) */
  defaultOpen?: boolean;
  /** Controlled open state - if provided, component is controlled */
  isOpen?: boolean;
  /** Callback when toggled - required for controlled mode */
  onToggle?: () => void;
  /** Additional classes for the container */
  className?: string;
  /** Additional classes for the trigger button */
  triggerClassName?: string;
  /** Classes applied to trigger when open */
  triggerOpenClassName?: string;
  /** Additional classes for the content area */
  contentClassName?: string;
}

/**
 * A simple, mobile-friendly accordion item.
 * Supports both controlled (isOpen + onToggle) and uncontrolled (defaultOpen) modes.
 */
export function AccordionItem({
  trigger,
  children,
  defaultOpen = false,
  isOpen: controlledIsOpen,
  onToggle,
  className,
  triggerClassName,
  triggerOpenClassName,
  contentClassName,
}: AccordionItemProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);

  // Use controlled mode if isOpen prop is provided
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const handleClick = () => {
    if (isControlled) {
      onToggle?.();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };

  return (
    <div className={cn("overflow-hidden", className)}>
      <button
        type="button"
        onClick={handleClick}
        aria-expanded={isOpen}
        className={cn(
          "w-full min-h-11 flex items-center justify-between gap-3",
          "text-start select-none touch-manipulation",
          "transition-colors motion-reduce:transition-none",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-primary focus-visible:ring-offset-2",
          triggerClassName,
          isOpen && triggerOpenClassName,
        )}
      >
        <span className="flex-1">{trigger}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground/60 shrink-0",
            "transition-transform duration-200 motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && <div className={contentClassName}>{children}</div>}
    </div>
  );
}
