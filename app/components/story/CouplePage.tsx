"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onNext: () => void;
}

export default function CouplePage({ onNext }: Props) {
  return (
    <main className="min-h-screen bg-linear-to-br from-rose-100 via-pink-100 to-orange-100 overflow-hidden">

      <div className="max-w-6xl mx-auto py-20 px-8">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-6xl font-bold text-pink-700"
        >
          My favorite place...
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .6 }}
          className="text-center text-4xl text-pink-600 mt-6"
        >
          will always be
          <br />
          next to you ❤️
        <br/>
        YOU ARE MY HOME❤️❤️❤️

        </motion.h2>

        {/* Main Photo */}

        <motion.div
          initial={{ opacity: 0, scale: .9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 flex justify-center"
        >
          <Image
            src="/photos/couple1.jpeg"
            width={600}
            height={750}
            alt=""
            className="rounded-3xl shadow-2xl"
          />
        </motion.div>

        {/* Two Photos */}

        <div className="grid md:grid-cols-2 gap-10 mt-10">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
          >
            <Image
              src="/photos/couple2.jpeg"
              width={450}
              height={550}
              alt=""
              className="rounded-3xl shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.8 }}
          >
            <Image
              src="/photos/couple3.jpeg"
              width={450}
              height={550}
              alt=""
              className="rounded-3xl shadow-xl"
            />
          </motion.div>

        </div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3 }}
          className="text-center text-4xl mt-14 text-pink-700 font-semibold leading-relaxed"
        >
          I wish time stopped
          <br />
          every time
          <br />
          Im with you. ❤️
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="flex justify-center"
        >
          <button
            onClick={onNext}
            className="mt-12 bg-pink-500 hover:bg-pink-600 transition px-10 py-4 rounded-full text-white text-xl shadow-xl"
          >
            Read My Letter 💌
          </button>
        </motion.div>

      </div>

    </main>
  );
}