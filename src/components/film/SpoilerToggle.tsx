"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/Button";

interface SpoilerToggleProps {
  spoilerContent: string;
  className?: string;
}

export function SpoilerToggle({
  spoilerContent,
  className = "",
}: SpoilerToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  if (!spoilerContent.trim()) {
    return null;
  }

  return (
    <div className={`space-y-4 ${className}`.trim()}>
      <Button
        variant="secondary"
        size="md"
        className="w-full sm:h-10 sm:w-auto"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? "Hide spoilers" : "Show spoilers"}
      </Button>

      <div
        id={panelId}
        role="region"
        aria-label="Review spoiler content"
        hidden={!isOpen}
      >
        {isOpen ? (
          <div className="rounded-sm border border-hairline bg-canvas px-4 py-3 font-sans text-[15px] leading-[1.6] text-primary">
            {spoilerContent}
          </div>
        ) : null}
      </div>
    </div>
  );
}
