"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

/** rendering is handled by branded cards in notify.tsx; this just positions the stack. */
const Toaster = (props: ToasterProps) => {
  return <Sonner theme="light" position="bottom-left" {...props} />;
};

export { Toaster };
