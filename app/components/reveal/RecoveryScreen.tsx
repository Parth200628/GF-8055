"use client";

import { useEffect, useState } from "react";

interface Props {
  onComplete: () => void;
}

const lines = [
  "RECOVERY MODE v1.3.8",
  "",
  "Recovering System...",
  "Checking Memory...",
  "Checking User Files...",
  "Searching...",
  "No other file found",
  "But WAIT!!...",
  "",
  "✓ One Special File Found",
  "",
  "Owner : Akshaya❤️",
  "Status : Priceless",
  "",
  "Opening..."
];

export default function RecoveryScreen({ onComplete }: Props) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible < lines.length) {
      const timer = setTimeout(() => {
        setVisible((v) => v + 1);
      }, 700);

      return () => clearTimeout(timer);
    } else {
      const done = setTimeout(() => {
        onComplete();
      }, 1800);

      return () => clearTimeout(done);
    }
  }, [visible, onComplete]);

  return (
    <main className="min-h-screen bg-black text-green-400 font-mono p-10">
      {lines.slice(0, visible).map((line, i) => (
        <p key={i} className="mb-2">
          {line}
        </p>
      ))}

      <span className="animate-pulse">█</span>
    </main>
  );
}