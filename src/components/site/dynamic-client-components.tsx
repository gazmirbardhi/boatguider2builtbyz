"use client";

import dynamic from "next/dynamic";

const CommandPalette = dynamic(
  () => import("@/components/site/command-palette").then((m) => ({ default: m.CommandPalette })),
  { ssr: false },
);

const KeyboardShortcuts = dynamic(
  () => import("@/components/site/keyboard-shortcuts").then((m) => ({ default: m.KeyboardShortcuts })),
  { ssr: false },
);

export function DynamicClientComponents() {
  return (
    <>
      <CommandPalette />
      <KeyboardShortcuts />
    </>
  );
}