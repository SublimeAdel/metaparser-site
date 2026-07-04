"use client";

import { useEffect } from "react";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable === true
  );
}

/** rough url sniff — enough to avoid firing on arbitrary pasted prose. */
function looksLikeUrl(text: string): boolean {
  const t = text.trim();
  if (!t || /\s/.test(t)) return false;
  return /^https?:\/\//i.test(t) || /^[\w-]+(\.[\w-]+)+/.test(t);
}

/**
 * fires `onUrl` when the user pastes a url anywhere on the page (ctrl/cmd+v),
 * unless they're pasting into an editable field (native paste wins there).
 */
export function usePasteUrl(onUrl: (url: string) => void) {
  useEffect(() => {
    function onPaste(event: ClipboardEvent) {
      if (isEditableTarget(event.target)) return;
      const text = event.clipboardData?.getData("text") ?? "";
      if (!looksLikeUrl(text)) return;
      event.preventDefault();
      onUrl(text.trim());
    }
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, [onUrl]);
}
