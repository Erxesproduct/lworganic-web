"use client";

import React from "react";

const EMBERS = [
  { left: "8%", bottom: "12%", size: 5, delay: "0s", duration: "8.5s" },
  { left: "18%", bottom: "26%", size: 4, delay: "2.1s", duration: "10s" },
  { left: "31%", bottom: "8%", size: 6, delay: "1.2s", duration: "9.2s" },
  { left: "46%", bottom: "18%", size: 4, delay: "3.4s", duration: "11s" },
  { left: "62%", bottom: "14%", size: 5, delay: "0.7s", duration: "8.8s" },
  { left: "74%", bottom: "24%", size: 6, delay: "2.8s", duration: "9.6s" },
  { left: "86%", bottom: "10%", size: 4, delay: "1.6s", duration: "10.5s" },
  { left: "93%", bottom: "22%", size: 5, delay: "4.1s", duration: "9s" },
];

export function CandlelightAmbiance({
  mood = "gold",
}: {
  mood?: "gold" | "emerald" | "crimson";
}) {
  const glowColor =
    mood === "emerald"
      ? "rgba(34, 152, 114, 0.34)"
      : mood === "crimson"
        ? "rgba(181, 52, 89, 0.34)"
        : "rgba(236, 200, 120, 0.32)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Flickering ambient candle halo */}
      <div
        className="animate-candle-glow absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full blur-3xl transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)` }}
      />
      <div
        className="animate-candle-glow absolute -bottom-24 left-[4%] h-[360px] w-[360px] rounded-full blur-3xl transition-colors duration-700"
        style={{
          animationDelay: "2s",
          background:
            "radial-gradient(circle, rgba(212, 164, 76, 0.24) 0%, transparent 70%)",
        }}
      />

      {/* Rising golden candle embers */}
      {EMBERS.map((e, idx) => (
        <span
          key={idx}
          className="animate-ember absolute rounded-full bg-[#F5DFB0]"
          style={{
            left: e.left,
            bottom: e.bottom,
            width: `${e.size}px`,
            height: `${e.size}px`,
            animationDelay: e.delay,
            animationDuration: e.duration,
            boxShadow: "0 0 12px 3px rgba(236, 200, 120, 0.7)",
          }}
        />
      ))}
    </div>
  );
}
