"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const STORAGE_KEY = "track-record:music-muted";
const TARGET_VOLUME = 0.25;
const FADE_MS = 2000;

/**
 * Looping background track. Browsers block audio until the user interacts, so
 * it starts on the first click/tap/keypress anywhere on the page (unless the
 * user muted it on a previous visit). The button in the bottom-left corner
 * toggles it, and the choice is remembered.
 */
export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fadeRef = useRef<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);

  function fadeTo(target: number, then?: () => void) {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    const from = audio.volume;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      audio.volume = from + (target - from) * t;
      if (t < 1) fadeRef.current = requestAnimationFrame(step);
      else {
        fadeRef.current = null;
        then?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  }

  function play() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setPlaying(true);
        fadeTo(TARGET_VOLUME);
      })
      .catch(() => {
        // Autoplay still blocked; the next interaction will try again.
      });
  }

  function pause() {
    fadeTo(0, () => audioRef.current?.pause());
    setPlaying(false);
  }

  // Restore the saved preference, then start on the first interaction.
  useEffect(() => {
    const savedMuted = localStorage.getItem(STORAGE_KEY) === "1";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setMuted(savedMuted);
    if (savedMuted) return;

    const events = ["pointerdown", "keydown"] as const;
    const start = (e: Event) => {
      // Clicking the toggle itself is handled by the toggle.
      if (buttonRef.current?.contains(e.target as Node)) return;
      if (audioRef.current && !audioRef.current.paused) return cleanup();
      play();
      cleanup();
    };
    const cleanup = () =>
      events.forEach((ev) => window.removeEventListener(ev, start));
    events.forEach((ev) => window.addEventListener(ev, start));
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggle() {
    if (playing) {
      pause();
      setMuted(true);
      localStorage.setItem(STORAGE_KEY, "1");
    } else {
      play();
      setMuted(false);
      localStorage.setItem(STORAGE_KEY, "0");
    }
  }

  const Icon = playing ? Volume2 : VolumeX;

  return (
    <>
      <audio ref={audioRef} src="/audio/background-music.mp3" loop preload="none" />
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mute background music" : "Play background music"}
        aria-pressed={!playing}
        title={playing ? "Mute music" : muted ? "Play music" : "Music starts on your first click"}
        className="fixed bottom-4 left-4 z-50 flex size-10 items-center justify-center rounded-full border bg-card/80 text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground focus-visible:outline-2"
      >
        <Icon className="size-5" />
      </button>
    </>
  );
}
