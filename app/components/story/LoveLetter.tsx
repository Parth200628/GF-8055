"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  onNext: () => void;
}

export default function LoveLetter({ onNext }: Props) {
  const [opened, setOpened] = useState(false);

  const fullLetter = `Dear Akshaya ❤️,

Thank you for walking into my life and making it sooo much more beautiful.

Every laugh, every hug, every ride, every little moment with you has become my favorite memory. You literally are my favorite person in the entire world. I can't wait to make so many more memories with you.

No matter where life takes us, I promise to always choose you, every single day. I want to spend my entire life with you.

I'm gonna LOVE YOUUU till my last breath. ❤️

Happy Girlfriend's Day ❤️

Forever Yours,

Your Sharma ❤️`;

  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (!opened) return;

    let index = 0;

    const timer = setInterval(() => {
      setDisplayText(fullLetter.slice(0, index));
      index++;

      if (index > fullLetter.length) {
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [opened]);

  return (
    <main className="min-h-screen bg-[#f7efe2] flex items-center justify-center px-5 py-10">

      {!opened ? (

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setOpened(true)}
          className="cursor-pointer bg-pink-200 rounded-3xl w-full max-w-md px-8 md:px-16 py-10 md:py-12 shadow-2xl"
        >

          <div className="text-6xl md:text-7xl text-center">
            💌
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-center mt-5 text-pink-700">
            A Letter For You ❤️
          </h2>

          <p className="text-center mt-4 text-gray-700 text-base md:text-lg">
            Tap to Open
          </p>

        </motion.div>

      ) : (

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl p-6 md:p-12"
        >

          <h1 className="text-5xl text-center mb-8">
            💌
          </h1>

          <div className="min-h-[360px] md:min-h-[420px] whitespace-pre-line text-base md:text-xl leading-8 md:leading-10 text-gray-700">

            {displayText}

            <span className="animate-pulse text-pink-500 font-bold">
              |
            </span>

          </div>

          {displayText.length === fullLetter.length && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >

              <button
                onClick={onNext}
                className="mt-10 md:mt-12 bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-lg md:text-xl font-semibold shadow-2xl shadow-pink-400/40"
              >
                One More Surprise 🌹
              </button>

            </motion.div>

          )}

        </motion.div>

      )}

    </main>
  );
}