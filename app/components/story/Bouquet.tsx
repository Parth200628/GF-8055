"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  onNext: () => void;
}

export default function Bouquet({ onNext }: Props) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 800),
      setTimeout(() => setStage(2), 1800),
      setTimeout(() => setStage(3), 3000),
      setTimeout(() => setStage(4), 4200),
      setTimeout(() => setStage(5), 6200),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <main className="min-h-screen bg-linear-to-br from-pink-100 via-rose-100 to-pink-200 flex flex-col justify-center items-center overflow-hidden px-6">

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-5xl font-bold text-pink-700 mb-12 text-center"
      >
        One Last Surprise... ❤️
      </motion.h1>

      <motion.div
        key={stage}
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          duration: 0.8,
          type: "spring",
        }}
        className="text-[140px]"
      >
        {stage === 0 && "🌹"}

        {stage === 1 && "🌹🌹🌹"}

        {stage === 2 && "🌹🌹🌹🌹🌹🌹"}

        {stage >= 3 && "💐"}
      </motion.div>

      {stage >= 3 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-3xl text-pink-700 mt-10 text-center"
        >
          These flowers may fade...
        </motion.p>
      )}

      {stage >= 4 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-3xl font-semibold text-pink-600 mt-6 text-center"
        >
          But my love for you never will. ❤️
        </motion.p>
      )}

      {stage >= 5 && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          onClick={onNext}
          className="mt-14 bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-full shadow-xl text-xl"
        >
          One Last Thing →
        </motion.button>
      )}

    </main>
  );
}