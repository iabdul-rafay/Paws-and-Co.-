"use client";

import { useState } from "react";

/**
 * Signature hero illustration: a small park scene with a dog and cat
 * that react playfully on click — the "magical" interactive moment
 * for the homepage.
 */
export function ParkScene() {
  const [dogPop, setDogPop] = useState(false);
  const [catPop, setCatPop] = useState(false);

  const triggerDog = () => {
    setDogPop(true);
    window.setTimeout(() => setDogPop(false), 700);
  };
  const triggerCat = () => {
    setCatPop(true);
    window.setTimeout(() => setCatPop(false), 700);
  };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md select-none">
      <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
        {/* sky */}
        <rect x="0" y="0" width="400" height="400" rx="32" fill="var(--color-secondary)" fillOpacity="0.12" />

        {/* sun */}
        <circle cx="330" cy="70" r="34" fill="var(--color-accent)" className="animate-bob" style={{ transformOrigin: "330px 70px" }} />

        {/* clouds */}
        <g className="animate-drift-slow" style={{ transformOrigin: "80px 60px" }}>
          <ellipse cx="80" cy="60" rx="34" ry="16" fill="white" fillOpacity="0.9" />
          <ellipse cx="105" cy="55" rx="22" ry="13" fill="white" fillOpacity="0.9" />
        </g>
        <g className="animate-drift-slower" style={{ transformOrigin: "230px 100px" }}>
          <ellipse cx="230" cy="100" rx="26" ry="12" fill="white" fillOpacity="0.8" />
        </g>

        {/* hills / grass */}
        <path d="M0 260 Q100 220 200 255 T400 250 V400 H0 Z" fill="var(--color-primary)" fillOpacity="0.18" />
        <path d="M0 300 Q120 265 220 295 T400 285 V400 H0 Z" fill="var(--color-secondary)" fillOpacity="0.25" />

        {/* tree */}
        <g transform="translate(58,190)">
          <rect x="14" y="55" width="10" height="40" rx="4" fill="#B08968" />
          <circle cx="19" cy="35" r="34" fill="var(--color-secondary)" fillOpacity="0.55" />
        </g>

        {/* bush */}
        <g transform="translate(300,235)">
          <ellipse cx="30" cy="30" rx="34" ry="22" fill="var(--color-secondary)" fillOpacity="0.45" />
        </g>

        {/* frisbee */}
        <ellipse cx="205" cy="150" rx="18" ry="6" fill="var(--color-accent)" className="animate-bob" />

        {/* --- DOG (click me) --- */}
        <g
          onClick={triggerDog}
          role="button"
          aria-label="Say hi to the dog"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && triggerDog()}
          className="cursor-pointer"
          style={{
            transform: dogPop ? "translateY(-14px)" : "translateY(0)",
            transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <g transform="translate(120,255)">
            {/* body */}
            <ellipse cx="30" cy="55" rx="34" ry="24" fill="var(--color-primary)" />
            {/* head */}
            <circle cx="72" cy="35" r="24" fill="var(--color-primary)" />
            {/* ear */}
            <ellipse cx="58" cy="18" rx="9" ry="14" fill="var(--color-primary)" transform="rotate(-20 58 18)" />
            {/* snout */}
            <ellipse cx="88" cy="42" rx="11" ry="8" fill="#FFF3EC" />
            <circle cx="95" cy="40" r="2.4" fill="var(--color-ink)" />
            {/* eye */}
            <circle cx="76" cy="30" r="2.6" fill="var(--color-ink)" />
            {/* legs */}
            <rect x="14" y="72" width="9" height="20" rx="4" fill="var(--color-primary)" />
            <rect x="40" y="74" width="9" height="18" rx="4" fill="var(--color-primary)" />
            {/* tail */}
            <path
              d="M0 45 Q-16 30 -6 12"
              stroke="var(--color-primary)"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              className="animate-tail-wag"
              style={{ transformOrigin: "0px 45px" }}
            />
          </g>
          {dogPop && (
            <text x="150" y="215" fontSize="26" className="animate-float-heart" style={{ transformOrigin: "150px 215px" }}>
              💛
            </text>
          )}
        </g>

        {/* --- CAT (click me) --- */}
        <g
          onClick={triggerCat}
          role="button"
          aria-label="Say hi to the cat"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && triggerCat()}
          className="cursor-pointer"
          style={{
            transform: catPop ? "translateY(-14px)" : "translateY(0)",
            transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <g transform="translate(255,270)">
            {/* body */}
            <ellipse cx="24" cy="40" rx="26" ry="18" fill="var(--color-ink)" fillOpacity="0.85" />
            {/* head */}
            <circle cx="55" cy="22" r="18" fill="var(--color-ink)" fillOpacity="0.85" />
            {/* ears */}
            <path d="M44 8 L50 -4 L58 9 Z" fill="var(--color-ink)" fillOpacity="0.85" />
            <path d="M62 8 L68 -3 L72 10 Z" fill="var(--color-ink)" fillOpacity="0.85" />
            {/* eye */}
            <circle cx="59" cy="21" r="2" fill="var(--color-accent)" />
            {/* tail */}
            <path
              d="M0 40 Q-18 20 -4 -4"
              stroke="var(--color-ink)"
              strokeOpacity="0.85"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              className="animate-tail-wag"
              style={{ transformOrigin: "0px 40px", animationDuration: "2.2s" }}
            />
          </g>
          {catPop && (
            <text x="300" y="235" fontSize="24" className="animate-float-heart" style={{ transformOrigin: "300px 235px" }}>
              🩵
            </text>
          )}
        </g>
      </svg>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Tap the pets to say hi 🐾
      </p>
    </div>
  );
}
