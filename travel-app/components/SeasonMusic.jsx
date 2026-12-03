"use client";
import { useRef, useState } from "react";

export default function SeasonMusic({ src }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        audio.volume = 0.4;
        await audio.play();
        setPlaying(true);
        setError("");
      } catch (playError) {
        setPlaying(false);
        setError(`Unable to play this audio source: ${playError.message}`);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} loop preload="metadata">
        <source src={src} type="audio/mpeg" />
      </audio>
      <button
        onClick={toggle}
        className="fixed bottom-6 right-6 z-50 bg-[#6B5E51] text-[#F7F4EF] w-12 h-12 rounded-full shadow-lg"
        aria-label="Toggle music"
        title={error || (playing ? "Pause music" : "Play music")}
      >
        {playing ? "🔊" : "🔇"}
      </button>
      {error && (
        <p role="alert" className="fixed bottom-20 right-6 z-50 max-w-xs rounded bg-white px-3 py-2 text-sm text-red-700 shadow">
          {error}
        </p>
      )}
    </>
  );
}