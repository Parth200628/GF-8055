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
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 flex flex-col justify-center items-center overflow-hidden px-6 py-10">

      {/* Title */}

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold text-pink-700 text-center"
      >
        One Last Surprise... ❤️
      </motion.h1>

      {/* Bouquet */}

      <motion.div
        key={stage}
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          duration: 0.8,
          type: "spring",
        }}
        className="mt-10 text-[90px] sm:text-[120px] md:text-[150px]"
      >
        {stage === 0 && "🌹"}

        {stage === 1 && "🌹🌹🌹"}

        {stage === 2 && "🌹🌹🌹🌹🌹🌹"}

        {stage >= 3 && "💐"}
      </motion.div>

      {/* Text */}

      {stage >= 3 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-xl sm:text-2xl md:text-3xl text-pink-700 text-center leading-relaxed"
        >
          These flowers may fade...
        </motion.p>
      )}

      {stage >= 4 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-5 text-2xl sm:text-3xl md:text-4xl font-semibold text-pink-600 text-center leading-relaxed px-4"
        >
          But my love for you
          <br />
          never will. ❤️
        </motion.p>
      )}

      {/* Button */}

      {stage >= 5 && (
        <motion.button
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="mt-10 md:mt-14 bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 md:px-10 py-3 md:py-4 rounded-full shadow-2xl shadow-pink-400/40 text-lg md:text-xl font-semibold"
        >
          One Last Thing →
        </motion.button>
      )}

    </main>
  );
}