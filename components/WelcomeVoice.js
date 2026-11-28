"use client";

import { useEffect } from "react";

const SRC = "/images/welcomevoice.mp3";

// Plays the welcome voice on every page load / refresh, with no extra screen or button.
// It tries to play immediately. If the browser blocks sound (no interaction yet), it plays
// automatically on the visitor's very first tap / click / key press, whatever they touch.
export default function WelcomeVoice() {
  useEffect(() => {
    const audio = new Audio(SRC);
    audio.preload = "auto";
    let done = false;
    const events = ["pointerdown", "pointerup", "click", "touchend", "keydown", "wheel"];
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, play));

    function play() {
      if (done) return;
      audio
        .play()
        .then(() => {
          done = true;
          cleanup();
        })
        .catch(() => {}); // blocked: retry on the next interaction
    }

    play();
    events.forEach((e) => window.addEventListener(e, play, { passive: true }));

    return () => {
      cleanup();
      if (!done) audio.pause();
    };
  }, []);

  return null;
}
