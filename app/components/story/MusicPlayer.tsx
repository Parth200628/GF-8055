"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  enabled: boolean;
}

export default function MusicPlayer({ enabled }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
    }
  }, []);

  async function startMusic() {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (!enabled && audioRef.current) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [enabled]);

  function toggleMusic() {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      startMusic();
    }
  }

  // Make available globally
  useEffect(() => {
    (window as Window & { startMusic?: () => void }).startMusic = startMusic;
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/love.mp3"
        loop
      />

      {enabled && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-2xl shadow-xl"
        >
          {playing ? "🎵" : "🔇"}
        </motion.button>
      )}
    </>
  );
}