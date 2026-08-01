"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import IntroScreen from "./components/intro/IntroScreen";
import LoadingScreen from "./components/loading/LoadingScreen";
import FakeDashboard from "./components/dashboard/FakeDashboard";
import SystemCorruption from "./components/error/SystemCorruption";
import GlitchScreen from "./components/error/GlitchScreen";
import RecoveryScreen from "./components/reveal/RecoveryScreen";
import HeroReveal from "./components/reveal/HeroReveal";

import BeautyPage from "./components/story/BeautyPage";
import CouplePage from "./components/story/CouplePage";
import LoveLetter from "./components/story/LoveLetter";
import Bouquet from "./components/story/Bouquet";
import FinalPage from "./components/story/FinalPage";
import MusicPlayer from "./components/story/MusicPlayer";

export default function Home() {
  const [screen, setScreen] = useState<
    | "intro"
    | "loading"
    | "dashboard"
    | "corrupt"
    | "glitch"
    | "recovery"
    | "hero"
    | "beauty"
    | "couple"
    | "letter"
    | "bouquet"
    | "final"
  >("intro");

  const musicEnabled = [
    "hero",
    "beauty",
    "couple",
    "letter",
    "bouquet",
    "final",
  ].includes(screen);

  return (
    <>
      {/* Music Player stays mounted the whole time */}
      <MusicPlayer enabled={musicEnabled} />

      <AnimatePresence mode="wait">

        {screen === "intro" && (
          <IntroScreen
            key="intro"
            onStart={() => setScreen("loading")}
          />
        )}

        {screen === "loading" && (
          <LoadingScreen
            key="loading"
            onComplete={() => setScreen("dashboard")}
          />
        )}

        {screen === "dashboard" && (
          <FakeDashboard
            key="dashboard"
            onCrash={() => setScreen("corrupt")}
          />
        )}

        {screen === "corrupt" && (
          <SystemCorruption
            key="corrupt"
            onComplete={() => setScreen("glitch")}
          />
        )}

        {screen === "glitch" && (
          <GlitchScreen
            key="glitch"
            onComplete={() => setScreen("recovery")}
          />
        )}

        {screen === "recovery" && (
          <RecoveryScreen
            key="recovery"
            onComplete={() => setScreen("hero")}
          />
        )}

        {screen === "hero" && (
          <HeroReveal
            key="hero"
            onContinue={() => setScreen("beauty")}
          />
        )}

        {screen === "beauty" && (
          <BeautyPage
            key="beauty"
            onNext={() => setScreen("couple")}
          />
        )}

        {screen === "couple" && (
          <CouplePage
            key="couple"
            onNext={() => setScreen("letter")}
          />
        )}

        {screen === "letter" && (
          <LoveLetter
            key="letter"
            onNext={() => setScreen("bouquet")}
          />
        )}

        {screen === "bouquet" && (
          <Bouquet
            key="bouquet"
            onNext={() => setScreen("final")}
          />
        )}

        {screen === "final" && (
          <FinalPage
            key="final"
          />
        )}

      </AnimatePresence>
    </>
  );
}