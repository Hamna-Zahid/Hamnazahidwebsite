"use client";

import { useState } from "react";

export default function EmailButton({
  className = "nav-btn nav-btn-solid",
  label = "EMAIL"
}: {
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText("ask.hamnazahid@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:ask.hamnazahid@gmail.com";
    }
  }

  return (
    <button
      type="button"
      className={className}
      onClick={handleCopy}
      title="Copy ask.hamnazahid@gmail.com"
      aria-live="polite"
    >
      {copied ? "COPIED ✓" : label}
    </button>
  );
}