"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onNext: () => void;
}

export default function BeautyPage({ onNext }: Props) {
  return (
    <main className="min-h-screen bg-linear-to-br from-pink-100 via-rose-50 to-pink-200 overflow-hidden relative">

      {/* Floating Hearts Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
  <motion.div
    key={i}
    initial={{
      y: "100%",
      opacity: 0,
    }}
    animate={{
      y: "-120%",
      opacity: [0, 0.7, 0],
    }}
    transition={{
      duration: 8 + (i % 5),
      repeat: Infinity,
      delay: i * 0.4,
    }}
    className="absolute text-pink-300 text-2xl"
    style={{
      left: `${(i * 5) % 100}%`,
    }}
  >
    ❤️
  </motion.div>
))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-pink-600 text-center"
        >
          My pretty babyyyy..... ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .8 }}
          className="mt-5 text-2xl text-pink-500 italic"
        >
          raising the beauty bar everyday ✨
        </motion.p>

        {/* Photos */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">

          {["beauty1.jpeg", "beauty2.jpeg", "beauty3.jpeg"].map(
            (photo, index) => (
              <motion.div
                key={photo}
                initial={{
                  opacity: 0,
                  y: 60,
                  rotate: index === 1 ? 0 : index % 2 === 0 ? -5 : 5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 1.2 + index * 0.5,
                  duration: 0.8,
                }}
                whileHover={{
                  scale: 1.05,
                  rotate: 0,
                }}
                className="bg-white p-3 rounded-3xl shadow-2xl"
              >
                <Image
                  src={`/photos/${photo}`}
                  alt=""
                  width={350}
                  height={450}
                  className="rounded-2xl object-cover"
                />
              </motion.div>
            )
          )}

        </div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-10 md:mt-16 text-3xl text-pink-700 text-center font-semibold"
        >
          wish i can hold you
          <br />
          in my arms right now ❤️
        </motion.h2>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.8 }}
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.96,
          }}
          onClick={onNext}
          className="mt-12 bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-full text-xl shadow-xl"
        >
          Next →
        </motion.button>

      </div>

    </main>
  );
}