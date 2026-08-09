import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

// ─────────────────────────────────────────────
//  ✏️  PASTE YOUR MESSAGE HERE
// ─────────────────────────────────────────────
const romanticMessage = `For Aeshaa ❤️❤️
The holder of my heart and the keeper of my future.
Aeshaa, you are my one and only, the absolute favorite part of my life, and the partner I want to spend every single fleeting second of my existence with. This is for you—the holder of my heart and the keeper of my future.

Rewrite My World
Before you came into my life, I thought I understood what happiness was. I had my routines, my plans, and a quiet sort of comfort that I clung to. Love, to me, always seemed like a risk—they say it makes you vulnerable, and for a long time, that terrified me.

But you didn't just join my world; you completely rewrote it, turning ordinary days into something extraordinary. Now, looking at you, loving you, and being loved by you, I realize that the very thing I used to fear is where I finally found my peace. Being completely open with you is the safest I have ever felt.

Aeshaa, you are seeing these words now, and this is the only way I know how to truly lay my heart bare for you. I am using the very skills I built my mind upon just to find the structure to express an emotion that is entirely beyond words.

Yesterday
Yesterday, we shared our first kiss.

But to me, it wasn’t just a kiss. It was the single most incredible moment of my entire life. In that exact second, it felt as though the very ground beneath me was trembling. My heart was racing so fast, so intensely, that it felt terrifying—and yet, it was the most beautiful, exhilarating peace I have ever known.

My world is a little less colorful, waiting for your return to paint the canvas again.

What I Mean When I Say 'I Love You More'
When I say 'I love you more,' I don't mean I love you more than you love me.
I mean I love you more than the bad days ahead of us, more than any distance that could ever come between us, and more than any obstacle that might try to get in our way.
I love you more than any words can describe, and no matter how much time passes, my heart will always find a way to love you just a little bit deeper.

I Love you More Aeshuuuuuu 😘😘😘😘😘`;

// ─────────────────────────────────────────────
//  Particle (heart) system
// ─────────────────────────────────────────────
function useParticles(active, count = 60) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!active) return;
    const burst = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: 100 + Math.random() * 20,
      size: 10 + Math.random() * 22,
      duration: 1.8 + Math.random() * 2.2,
      delay: Math.random() * 0.9,
      wobble: (Math.random() - 0.5) * 60,
      symbol: ["♡", "♥", "✦", "✿", "❀"][Math.floor(Math.random() * 5)],
      hue: [340, 350, 320, 0, 355][Math.floor(Math.random() * 5)],
    }));
    setParticles(burst);
    const timer = setTimeout(() => setParticles([]), 5000);
    return () => clearTimeout(timer);
  }, [active, count]);

  return particles;
}

// Ambient floating hearts in background
function AmbientHearts() {
  const hearts = useRef(
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: 5 + Math.random() * 90,
      duration: 12 + Math.random() * 18,
      delay: -Math.random() * 20,
      size: 8 + Math.random() * 14,
      opacity: 0.06 + Math.random() * 0.12,
    }))
  ).current;

  return (
    <div className="ambient-hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="ambient-heart"
          style={{
            left: `${h.x}%`,
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            opacity: h.opacity,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}

// Confetti burst particles
function Particles({ particles }) {
  return (
    <div className="particle-container" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            bottom: `${p.y}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--wobble": `${p.wobble}px`,
            color: `hsl(${p.hue}, 75%, 62%)`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}

// Wax seal SVG
function WaxSeal({ onClick, pulsing }) {
  return (
    <button
      className={`wax-seal ${pulsing ? "wax-seal--pulsing" : ""}`}
      onClick={onClick}
      aria-label="Open the letter"
    >
      <svg viewBox="0 0 120 120" width="120" height="120">
        <circle cx="60" cy="60" r="56" fill="#9b2c4e" />
        <circle cx="60" cy="60" r="50" fill="#b83060" />
        <circle cx="60" cy="60" r="44" fill="#c4375c" stroke="#9b2c4e" strokeWidth="1" />
        <text x="60" y="68" textAnchor="middle" fontSize="32" fill="#fce8ef" fontFamily="serif">
          ♡
        </text>
      </svg>
      <span className="seal-label">Open with Love</span>
    </button>
  );
}

// Envelope SVG
function Envelope({ opened }) {
  return (
    <div className={`envelope-wrap ${opened ? "envelope-wrap--opened" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 320 220" className="envelope-svg">
        {/* Body */}
        <rect x="0" y="40" width="320" height="180" rx="8" fill="#f8e8ed" stroke="#d4a0b0" strokeWidth="1.5" />
        {/* Back flap (behind) */}
        <polygon points="0,40 160,130 320,40" fill="#edd5df" stroke="#d4a0b0" strokeWidth="1.5" />
        {/* Left triangle */}
        <polygon points="0,40 0,220 145,130" fill="#f2dbe5" stroke="#d4a0b0" strokeWidth="1" />
        {/* Right triangle */}
        <polygon points="320,40 320,220 175,130" fill="#f2dbe5" stroke="#d4a0b0" strokeWidth="1" />
        {/* Bottom triangle */}
        <polygon points="0,220 160,130 320,220" fill="#f8e8ed" stroke="#d4a0b0" strokeWidth="1" />
        {/* Front flap */}
        <polygon
          className={`envelope-flap ${opened ? "envelope-flap--open" : ""}`}
          points="0,40 160,130 320,40"
          fill="#f0d6e2"
          stroke="#d4a0b0"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

// YES button
function YesButton({ onYes, fired }) {
  return (
    <div className="yes-area">
      {fired ? (
        <p className="yes-response">
          And I love you, endlessly. ♡
        </p>
      ) : (
        <>
          <p className="yes-prompt">Do you feel it too ?</p>
          <button className="yes-btn" onClick={onYes}>
            Yes ♡
          </button>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
//  Main App
// ─────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("landing"); // "landing" | "opening" | "letter"
  const [yesFired, setYesFired] = useState(false);
  const [burstActive, setBurstActive] = useState(false);
  const particles = useParticles(burstActive);

  const handleOpen = useCallback(() => {
    setScreen("opening");
    setTimeout(() => setScreen("letter"), 1200);
  }, []);

  const handleYes = useCallback(() => {
    setYesFired(true);
    setBurstActive(true);
    setTimeout(() => setBurstActive(false), 100);
  }, []);

  // Re-trigger burst on repeat clicks
  const handleYesAgain = useCallback(() => {
    setBurstActive(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setBurstActive(true));
    });
  }, []);

  const paragraphs = romanticMessage.split("\n\n");

  return (
    <div className="root">
      <AmbientHearts />
      <Particles particles={particles} />

      {/* ── LANDING SCREEN ── */}
      {(screen === "landing" || screen === "opening") && (
        <div className={`landing ${screen === "opening" ? "landing--fading" : ""}`}>
          <p className="landing-eyebrow">A letter, written for you</p>
          <h1 className="landing-title">
            Something I've<br />wanted to say
          </h1>
          <Envelope opened={screen === "opening"} />
          <WaxSeal onClick={handleOpen} pulsing={screen === "landing"} />
        </div>
      )}

      {/* ── LETTER SCREEN ── */}
      {screen === "letter" && (
        <div className="letter-screen">
          <div className="letter-card">
            {/* Decorative top border */}
            <div className="card-ornament" aria-hidden="true">
              <span>✦</span>
              <span className="ornament-line" />
              <span>♡</span>
              <span className="ornament-line" />
              <span>✦</span>
            </div>

            <header className="letter-header">
              <p className="letter-date">
                {new Date().toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </header>

            <div className="letter-body">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="letter-para"
                  style={{ animationDelay: `${0.3 + i * 0.12}s` }}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="card-ornament card-ornament--bottom" aria-hidden="true">
              <span>✦</span>
              <span className="ornament-line" />
              <span>♡</span>
              <span className="ornament-line" />
              <span>✦</span>
            </div>

            <YesButton
              onYes={yesFired ? handleYesAgain : handleYes}
              fired={yesFired}
            />
          </div>
        </div>
      )}
    </div>
  );
}