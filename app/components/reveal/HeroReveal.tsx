"use client";

import { motion } from "framer-motion";
import Image from "next/image";


interface Props{
    onContinue: () => void;
}

export default function HeroReveal({ onContinue }: Props){
  return (
    <main className="relative h-screen overflow-hidden">

      {/* Background */}

      <Image
        src="/photos/hero.jpeg"
        alt="Her"
        fill
        className="object-cover scale-105 blur-[1px] brightness-40"
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}

      <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
        className="absolute inset-0 flex flex-col justify-center items-center text-white"
      >

        <motion.h1
          initial={{ y: 40 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.4 }}
          className="text-4xl md:text-6xl font-black text-white drop-shadow-[0_0_25px_rgba(255,100,180,0.9)]"
        >
          Happy Girlfriend&apos;s Day ❤️
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-6 text-xl md:text-3xl text-pink-300"
        >
          My Beautiful Babyyy
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8 }}
          className="mt-10 text-xl max-w-xl text-center"
        >
          Something special waiting for you...
        </motion.p>
        <motion.button
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 4 }}
  onClick={onContinue}
  className="mt-12 bg-pink-500 hover:bg-pink-600 px-8 py-4 rounded-full text-xl font-semibold shadow-xl"
>
  Continue ❤️
</motion.button>

      </motion.div>

    </main>
  );
}