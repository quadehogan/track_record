"use client";

import { Popover } from "@base-ui/react/popover";
import { CircleHelp } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * A small "?" that shows a short hint. Opens on hover (desktop) and on
 * tap/click (touch), unlike a plain tooltip which touch screens can't open.
 */
export function InfoHint({
  children,
  label = "More info",
  className,
}: {
  children: React.ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover
        delay={100}
        aria-label={label}
        className={cn(
          "inline-flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring",
          className,
        )}
      >
        <CircleHelp className="size-4" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="top" sideOffset={6} className="isolate z-50">
          <Popover.Popup className="max-w-72 origin-(--transform-origin) rounded-md bg-foreground px-3 py-1.5 text-xs text-background shadow-md duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
            {children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
