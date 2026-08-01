"use client";

import { useEffect, useState } from "react";

const loadingSteps = [
  "Initializing project...",
  "Loading assets...",
  "Connecting to API...",
  "Connecting to database...",
  "Starting services...",
  "Launching application...",
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({
  onComplete,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(loadingSteps[0]);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current += 2;

      setProgress(current);

      const stepIndex = Math.min(
        Math.floor((current / 100) * loadingSteps.length),
        loadingSteps.length - 1
      );

      setCurrentStep(loadingSteps[stepIndex]);

      if (current >= 100) {
        clearInterval(interval);

        setTimeout(() => {
          onComplete();
        }, 1200);
      }
    }, 70);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <main className="min-h-screen bg-[#0d1117] flex items-center justify-center text-white">
      <div className="w-175 rounded-2xl border border-gray-700 bg-[#161b22] p-10 shadow-2xl">

        <h2 className="text-3xl font-bold mb-2 text-cyan-400">
          DevCollab Development Studio
        </h2>

        <p className="text-gray-400 mb-8">
          Internal Testing Build
        </p>

        <div className="space-y-2 text-sm text-gray-300">
          <p>Project : Nexus Analytics Dashboard</p>
          <p>Version : v4.8.2</p>
          <p>Tester Name: Akshaya</p>
        </div>

        <div className="mt-10">

          <div className="flex justify-between mb-2">
            <span>{currentStep}</span>
            <span>{progress}%</span>
          </div>

          <div className="h-3 rounded-full bg-gray-700 overflow-hidden">

            <div
              className="h-full bg-cyan-400 transition-all duration-75"
              style={{ width: `${progress}%` }}
            />

          </div>

        </div>

        <p className="mt-8 text-green-400 animate-pulse">
          Please wait...
        </p>

      </div>
    </main>
  );
}