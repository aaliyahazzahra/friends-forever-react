import { useEffect, useRef, useState, useCallback } from "react";

const NO_PHRASES = [
  "Are you sure? 🥺",
  "Really?",
  "Think again… 🤔",
  "Don't be like that 😢",
  "You're breaking my heart :(",
  "Pleaseee 🥹",
  "'No' isn't allowed 💔",
  "Just say Yes~ 🌸",
];

const BG_EMOJIS = ["💖", "💗", "🌸", "✨", "💕", "🩷"];
const SPARKLE_EMOJIS = ["✨", "💖", "⭐", "🌸", "💫", "🩷"];
const CELEBRATE_EMOJIS = ["💖", "💗", "🎉", "✨", "🌸", "💕", "🧸", "🩷", "⭐"];

// Pre-generate background hearts once
const BG_HEARTS = Array.from({ length: 16 }, () => {
  const dur = 8 + Math.random() * 10;
  return {
    emoji: BG_EMOJIS[Math.floor(Math.random() * BG_EMOJIS.length)],
    left: Math.random() * 100,
    size: 16 + Math.random() * 26,
    dur,
    delay: -Math.random() * dur,
  };
});

// Keep the buttons from wandering off the playground edges (px offsets from center)
const clampX = (x) => Math.max(-120, Math.min(120, x));
const clampY = (y) => Math.max(-45, Math.min(45, y));

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [hint, setHint] = useState("psst… pick the right answer, okay~ 🥺");
  const [showModal, setShowModal] = useState(false);

  // Button positions (offset in px from the playground center)
  const [yesPos, setYesPos] = useState({ x: -70, y: 0 });
  const [noPos, setNoPos] = useState({ x: 70, y: 0 });

  const [sparkles, setSparkles] = useState([]);
  const [pieces, setPieces] = useState([]);
  const sparkleId = useRef(0);
  const lastSpark = useRef(0);

  const noGone = noCount >= 6;
  const yesScale = 1 + noCount * 0.42;
  const noScale = Math.max(0.55, 1 - noCount * 0.09);

  // ---- Sparkle trail following the cursor ----
  useEffect(() => {
    const onMove = (e) => {
      const now = performance.now();
      if (now - lastSpark.current < 45) return; // throttle
      lastSpark.current = now;
      const id = sparkleId.current++;
      const s = {
        id,
        x: e.clientX + (Math.random() * 14 - 7),
        y: e.clientY + (Math.random() * 14 - 7),
        emoji: SPARKLE_EMOJIS[Math.floor(Math.random() * SPARKLE_EMOJIS.length)],
        size: 12 + Math.random() * 12,
        dur: 600 + Math.random() * 400,
      };
      setSparkles((prev) => [...prev, s]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((p) => p.id !== id));
      }, s.dur);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // ---- Gentle idle wandering — only starts once "No" has been clicked ----
  useEffect(() => {
    if (noCount === 0 || noGone || showModal) return;
    const interval = setInterval(() => {
      setYesPos((p) => ({
        x: clampX(p.x + (Math.random() * 30 - 15)),
        y: clampY(p.y + (Math.random() * 20 - 10)),
      }));
      setNoPos((p) => ({
        x: clampX(p.x + (Math.random() * 30 - 15)),
        y: clampY(p.y + (Math.random() * 20 - 10)),
      }));
    }, 1400);
    return () => clearInterval(interval);
  }, [noCount, noGone, showModal]);

  // "No" dodges the cursor — but only after it's been clicked at least once
  const dodgeNo = useCallback(() => {
    if (noGone || noCount === 0) return;
    setNoPos({
      x: clampX(Math.random() * 220 - 110),
      y: clampY(Math.random() * 80 - 40),
    });
  }, [noGone, noCount]);

  const handleNo = () => {
    setNoCount((c) => {
      const next = c + 1;
      setHint(
        next >= 6
          ? "there's only one choice now~ 💖"
          : "see? the Yes button keeps getting bigger 😆"
      );
      return next;
    });
    // once "No" is clicked, the buttons come alive and start moving around
    setNoPos({
      x: clampX(Math.random() * 220 - 110),
      y: clampY(Math.random() * 80 - 40),
    });
    setYesPos((p) => ({ x: clampX(p.x - 8), y: p.y }));
  };

  const celebrate = () => {
    const batch = Array.from({ length: 70 }, (_, i) => {
      const dur = 2.4 + Math.random() * 2.6;
      return {
        id: `c${Date.now()}-${i}`,
        emoji: CELEBRATE_EMOJIS[Math.floor(Math.random() * CELEBRATE_EMOJIS.length)],
        left: Math.random() * 100,
        size: 16 + Math.random() * 24,
        dur,
        delay: Math.random() * 0.6,
      };
    });
    setPieces(batch);
    setTimeout(() => setPieces([]), 6000);
  };

  const handleYes = () => {
    celebrate();
    setTimeout(() => setShowModal(true), 250);
  };

  const reset = () => {
    setNoCount(0);
    setHint("psst… pick the right answer, okay~ 🥺");
    setShowModal(false);
    setYesPos({ x: -70, y: 0 });
    setNoPos({ x: 70, y: 0 });
    setPieces([]);
  };

  return (
    <>
      {/* Background floating hearts */}
      <div className="bg-hearts">
        {BG_HEARTS.map((h, i) => (
          <span
            key={i}
            className="bg-heart"
            style={{
              left: `${h.left}vw`,
              fontSize: `${h.size}px`,
              animationDuration: `${h.dur}s`,
              animationDelay: `${h.delay}s`,
            }}
          >
            {h.emoji}
          </span>
        ))}
      </div>

      {/* Sparkle cursor trail */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle"
          style={{
            left: s.x,
            top: s.y,
            fontSize: s.size,
            animation: `sparkleOut ${s.dur}ms ease-out forwards`,
          }}
        >
          {s.emoji}
        </span>
      ))}

      {/* Celebration falling pieces */}
      {pieces.map((p) => (
        <span
          key={p.id}
          className="piece"
          style={{
            left: `${p.left}vw`,
            fontSize: `${p.size}px`,
            animation: `fall ${p.dur}s linear ${p.delay}s forwards`,
          }}
        >
          {p.emoji}
        </span>
      ))}

      {/* Main card */}
      <div className="card">
        <div className="sticker">🐻‍❄️</div>
        <h1>
          Will we be
          <br />
          friends forever?
        </h1>
        <div className="subtitle">Pretty please say yes~ 💕</div>

        <div className="playground">
          <button
            className="btn-float btn-yes"
            style={{
              transform: `translate(-50%, -50%) translate(${yesPos.x}px, ${yesPos.y}px) scale(${yesScale})`,
            }}
            onClick={handleYes}
          >
            Yes 💖
          </button>

          {!noGone && (
            <button
              className="btn-float btn-no"
              style={{
                transform: `translate(-50%, -50%) translate(${noPos.x}px, ${noPos.y}px) scale(${noScale})`,
                opacity: noScale <= 0.55 ? 0.85 : 1,
              }}
              onMouseEnter={dodgeNo}
              onClick={handleNo}
            >
              {noCount === 0 ? "No" : NO_PHRASES[(noCount - 1) % NO_PHRASES.length]}
            </button>
          )}
        </div>

        <div className="hint">{hint}</div>
      </div>

      {/* Celebration modal */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) reset();
          }}
        >
          <div className="modal">
            <div className="sticker">🧸💞</div>
            <h2>Yay, friends forever! 💖✨</h2>
            <p>Best friends till the end, pinky promise! 🤝🌸</p>
            <button className="btn-restart" onClick={reset}>
              You're my bestie! 💕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
