"use client";

import { motion, AnimatePresence } from "framer-motion";

interface NotificationProps {
  show: boolean;
  message: string;
}

export default function Notification({
  show,
  message,
}: NotificationProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0,
            x: 100,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: 100,
          }}
          className="fixed top-6 right-6 z-50"
        >
          <div className="bg-[#161b22] border border-cyan-500 rounded-xl px-6 py-4 shadow-2xl">
            {message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}