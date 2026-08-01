"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onNext: () => void;
}

export default function BeautyPage({ onNext }: Props) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 overflow-hidden relative">

      {/* Floating Hearts */}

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

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-5 md:px-8 py-12">

        {/* Heading */}

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-6xl font-bold text-pink-600 text-center leading-tight"
        >
          My pretty babyyyy..... ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-4 text-lg md:text-2xl text-pink-500 italic text-center"
        >
          raising the beauty bar everyday ✨
        </motion.p>

        {/* Photos */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-10 md:mt-16 w-full max-w-6xl">

          {["beauty1.jpeg", "beauty2.jpeg", "beauty3.jpeg"].map(
            (photo, index) => (
              <motion.div
                key={photo}
                initial={{
                  opacity: 0,
                  y: 60,
                  rotate:
                    index === 1
                      ? 0
                      : index % 2 === 0
                      ? -5
                      : 5,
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
                  scale: 1.04,
                  rotate: 0,
                }}
                className="bg-white p-3 rounded-3xl shadow-2xl"
              >
                <Image
                  src={`/photos/${photo}`}
                  alt="Beautiful"
                  width={350}
                  height={450}
                  className="rounded-2xl object-cover w-full h-auto"
                />
              </motion.div>
            )
          )}

        </div>

        {/* Bottom Text */}

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-10 md:mt-14 text-2xl md:text-4xl text-pink-700 text-center font-semibold leading-relaxed px-4"
        >
          wish i can hold you
          <br />
          in my arms right now ❤️
        </motion.h2>

        {/* Button */}

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.8 }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={onNext}
          className="mt-10 md:mt-12 bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-lg md:text-xl font-semibold shadow-2xl shadow-pink-400/40"
        >
          Next →
        </motion.button>

      </div>

    </main>
  );
}