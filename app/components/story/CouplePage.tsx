"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onNext: () => void;
}

export default function CouplePage({ onNext }: Props) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-orange-100 overflow-hidden">

      <div className="max-w-6xl mx-auto py-12 md:py-20 px-5 md:px-8">

        {/* Heading */}

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-4xl md:text-6xl font-bold text-pink-700 leading-tight"
        >
          My favorite place...
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-2xl md:text-4xl text-pink-600 mt-5 leading-relaxed"
        >
          will always be
          <br />
          next to you ❤️
          <br />
          <span className="font-bold">
            YOU ARE MY HOME ❤️❤️❤️
          </span>
        </motion.h2>

        {/* Main Photo */}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex justify-center"
        >
          <Image
            src="/photos/couple1.jpeg"
            width={600}
            height={750}
            alt="Our photo"
            className="rounded-3xl shadow-2xl w-full max-w-md md:max-w-lg h-auto"
          />
        </motion.div>

        {/* Two Photos */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="flex justify-center"
          >
            <Image
              src="/photos/couple2.jpeg"
              width={450}
              height={550}
              alt="Our photo"
              className="rounded-3xl shadow-xl w-full max-w-sm h-auto"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.8 }}
            className="flex justify-center"
          >
            <Image
              src="/photos/couple3.jpeg"
              width={450}
              height={550}
              alt="Our photo"
              className="rounded-3xl shadow-xl w-full max-w-sm h-auto"
            />
          </motion.div>

        </div>

        {/* Quote */}

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3 }}
          className="text-center text-2xl md:text-4xl mt-12 text-pink-700 font-semibold leading-relaxed px-4"
        >
          I wish time stopped
          <br />
          every time
          <br />
          I am with you. ❤️
        </motion.h2>

        {/* Button */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="flex justify-center"
        >
          <button
            onClick={onNext}
            className="mt-10 md:mt-12 bg-pink-500 hover:bg-pink-600 transition-all duration-300 px-8 md:px-10 py-3 md:py-4 rounded-full text-white text-lg md:text-xl font-semibold shadow-2xl shadow-pink-400/40"
          >
            Read My Letter 💌
          </button>
        </motion.div>

      </div>

    </main>
  );
}