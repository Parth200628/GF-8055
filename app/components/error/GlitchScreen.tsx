"use client";

import { useEffect } from "react";

interface Props {
  onComplete: () => void;
}

export default function GlitchScreen({ onComplete }: Props) {

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <main className="min-h-screen bg-black flex items-center justify-center">
      <h1 className="text-red-600 text-7xl font-black">
        ERROR FOUND
      </h1>
    </main>
  );
}