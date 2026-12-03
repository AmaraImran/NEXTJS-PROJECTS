"use client";
import { useEffect, useState } from "react";

const SYMBOLS = { leaves: "🍂", snow: "❄️", petals: "🌸" };

export default function FallingEffect({ effect }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!SYMBOLS[effect]) return;
    setItems(
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 18,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 10,
      }))
    );
  }, [effect]);

  if (!SYMBOLS[effect]) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {items.map((it) => (
        <span
          key={it.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${it.left}%`,
            fontSize: it.size,
            opacity: 0.8,
            animation: `fall ${it.duration}s linear ${it.delay}s infinite`,
          }}
        >
          {SYMBOLS[effect]}
        </span>
      ))}
    </div>
  );
}