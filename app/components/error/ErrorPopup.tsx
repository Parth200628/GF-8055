"use client";

import { motion } from "framer-motion";

interface ErrorPopupProps {
  onContinue: () => void;
}

export default function ErrorPopup({
  onContinue,
}: ErrorPopupProps) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
          y: -30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.35,
        }}
        className="w-125 rounded-xl bg-[#1b1b1b] border border-red-500 shadow-2xl overflow-hidden"
      >

        <div className="bg-red-600 px-5 py-3 text-white font-bold">
          ⚠ Critical Exception
        </div>

        <div className="p-6 text-gray-200">

          <p className="mb-4">
            An unexpected application error has occurred.
          </p>

          <div className="bg-black rounded-lg p-4 font-mono text-sm space-y-2">

            <p>Error Code : GF-0801</p>
            <p>Memory corruption detected.</p>
            <p>Dashboard renderer crashed.</p>

          </div>

          <button
            onClick={onContinue}
            className="mt-6 w-full rounded-lg bg-red-600 hover:bg-red-500 py-3 font-semibold transition"
          >
            Continue
          </button>

        </div>

      </motion.div>

    </div>
  );
}