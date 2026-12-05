"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

import { getButtonClasses } from "@/components/ui/Button";

interface BackToFilmsProps {
  fallbackHref?: string;
}

function isSameOriginReferrer(): boolean {
  if (!document.referrer) {
    return false;
  }

  try {
    return new URL(document.referrer).origin === window.location.origin;
  } catch {
    return false;
  }
}

export function BackToFilms({ fallbackHref = "/films" }: BackToFilmsProps) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (isSameOriginReferrer()) {
      event.preventDefault();
      router.back();
    }
  }

  return (
    <Link
      href={fallbackHref}
      onClick={handleClick}
      className={getButtonClasses({
        variant: "secondary",
        size: "md",
        className: "sm:h-10",
      })}
    >
      <span aria-hidden="true">←</span>
      Back to films
    </Link>
  );
}
