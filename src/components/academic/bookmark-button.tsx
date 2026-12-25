"use client";

import { useSyncExternalStore } from "react";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "prepup_bookmarked_questions";
const BOOKMARK_EVENT = "prepup-bookmarks-changed";

function readBookmarks(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(BOOKMARK_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BOOKMARK_EVENT, callback);
  };
}

interface BookmarkButtonProps {
  questionId: string;
  size?: "sm" | "md";
  className?: string;
}

export function BookmarkButton({
  questionId,
  size = "sm",
  className,
}: BookmarkButtonProps) {
  const saved = useSyncExternalStore(
    subscribe,
    () => readBookmarks().includes(questionId),
    () => false
  );

  function handleToggle() {
    const current = readBookmarks();
    const exists = current.includes(questionId);
    const next = exists
      ? current.filter((id) => id !== questionId)
      : [...current, questionId];

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(BOOKMARK_EVENT));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  return (
    <Button
      type="button"
      variant={saved ? "secondary" : "outline"}
      size={size}
      onClick={handleToggle}
      aria-pressed={saved}
      className={cn("print:hidden", className)}
    >
      <Bookmark
        className={cn("h-3.5 w-3.5", saved && "fill-[#4F46E5] text-[#4F46E5]")}
        aria-hidden="true"
      />
      <span>{saved ? "Saved" : "Bookmark"}</span>
    </Button>
  );
}
