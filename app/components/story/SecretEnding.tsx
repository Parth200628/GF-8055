"use client";

import { motion } from "framer-motion";

export default function SecretEnding() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-8">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="max-w-3xl text-center"
      >

        <h1 className="text-5xl mb-14">
          ❤️
        </h1>

        <p className="text-2xl leading-10 whitespace-pre-line">

One last thing...

Thank you.

For existing.

For choosing me.

For making life feel like home.

For making me feel better
even on my worst days.

but I promise Ill never
stop loving you in any situation.

I love you.

Always.

❤️

        </p>

      </motion.div>

    </main>
  );
}