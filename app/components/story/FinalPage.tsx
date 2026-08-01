"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import SecretEnding from "./SecretEnding";

export default function FinalPage() {
  const [showPS, setShowPS] = useState(false);
  const [openSecret, setOpenSecret] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPS(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  if (openSecret) {
    return <SecretEnding />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-200 via-rose-100 to-red-100 flex items-center justify-center">

      {/* Floating Hearts */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {[...Array(50)].map((_, i) => (

          <motion.div
            key={i}
            initial={{
              y: "110%",
              opacity: 0,
            }}
            animate={{
              y: "-120%",
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8 + (i % 6),
              repeat: Infinity,
              delay: i * 0.2,
            }}
            className="absolute text-3xl"
            style={{
              left: `${(i * 7) % 100}%`,
            }}
          >
            ❤️
          </motion.div>

        ))}

      </div>

      <div className="relative z-10 text-center px-8">

        {/* Beating Heart */}

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
          className="text-8xl"
        >
          ❤️
        </motion.div>

        {/* I */}

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-5xl md:text-8xl font-black text-pink-700"
        >
          I...
        </motion.h1>

        {/* LOVE */}

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-6xl md:text-8xl font-black text-pink-700"
        >
          LOVE...
        </motion.h1>

        {/* YOU */}

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="text-6xl md:text-8xl font-black text-pink-700"
        >
          YOUUUUU...
        </motion.h1>

        {/* SO MUCH */}

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 4,
            duration: 1,
          }}
          className="mt-6 text-6xl md:text-8xl font-black text-red-600"
        >
          SOOOOOO  SOOOOO MUCHHH ❤️
        </motion.h1>

        {/* Message */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 6 }}
          className="mt-14 text-2xl text-pink-700 max-w-3xl mx-auto leading-relaxed"
        >
          Nothing can ever show
          <br />
          how much you mean to me...
          <br />
          <br />
          But I hope this one
          <br />
          made you smile. ❤️
        </motion.p>

        {/* Signature */}

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 8 }}
          className="mt-16 text-4xl text-pink-800"
        >
          Forever Yours,
          <br />
          <span className="font-bold">
            Your Sharma ❤️
          </span>
        </motion.h2>

        {/* Secret Easter Egg */}

        {showPS && (

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            onClick={() => setOpenSecret(true)}
            className="mt-20 cursor-pointer text-lg text-pink-500 hover:text-pink-700 transition"
          >
            P.S. ❤️ click here!!
          </motion.p>

        )}

      </div>

    </main>
  );
}