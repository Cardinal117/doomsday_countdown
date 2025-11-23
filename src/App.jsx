// Improved mobile-friendly UI with Tachyons + nuclear icon
// You must place the SVG at: /public/nuclear.svg (download from provided URL)

import { useState, useEffect } from "react";

const TOTAL_SECONDS = 100 * 24 * 60 * 60;
const COOKIE_KEY = "nuclear_doomsday_final";

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_KEY);
    if (saved) {
      const { start } = JSON.parse(saved);
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const remaining = Math.max(0, TOTAL_SECONDS - elapsed);
      setTimeLeft(remaining);
      setAccepted(true);
    } else {
      setTimeout(() => setShowBar(true), 2000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify({ start: Date.now() }));
    setAccepted(true);
    setShowBar(false);
  };

  useEffect(() => {
    if (!accepted || timeLeft <= 0) return;

    const id = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next % 60 === 59) {
          document.body.classList.add("shake");
          setTimeout(() => document.body.classList.remove("shake"), 600);
        }
        return Math.max(0, next);
      });
    }, 1000);

    return () => clearInterval(id);
  }, [accepted, timeLeft]);

  const days = Math.floor(timeLeft / 86400);
  const hours = Math.floor((timeLeft % 86400) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  if (!accepted && showBar) {
    return (
      <>
        <div className="vh-100 bg-near-black flex items-center justify-center pa3 tc">
          <h1 className="white f2 f1-ns fw9 tracked-tight">
            DOOMSDAY COUNTDOWN
          </h1>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-dark-red white shadow-5 z-999 animate-slide-up">
          <div className="pa3 flex flex-column flex-row-ns items-center justify-between gap3">
            <div className="flex items-center gap3 mb3 mb0-ns">
              <img src="/nuclear.svg" alt="warning" className="w2 h2" />
              <span className="f3 fw7">Radiation Warning</span>
            </div>

            <p className="f5 ma0 tc tl-ns">
              Radioactive cookies required to begin 100‑day countdown.
            </p>

            <button
              onClick={accept}
              className="mt3 mt0-ns pv2 ph4 bg-white dark-red br-pill fw8 pointer dim"
            >
              AUTHORIZE
            </button>
          </div>
        </div>
      </>
    );
  }

  if (timeLeft === 0) {
    return (
      <div className="vh-100 bg-dark-red white flex items-center justify-center tc">
        <h1 className="f1 f-headline-ns fw9">DETONATION COMPLETE</h1>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-near-black white relative overflow-hidden pa3">
      {/* Floating nuclear icons */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(18)].map((_, i) => (
          <img
            key={i}
            src="/nuclear.svg"
            alt=""
            className="absolute o-10"
            style={{
              width: "60px",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${
                20 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-2 flex flex-column items-center justify-center min-vh-100 tc">
        <h1 className="red f2 f1-ns fw9 mb4">DOOMSDAY COUNTDOWN</h1>

        <div className="flex flex-wrap justify-center gap3 gap4-ns">
          <TimeBox value={days + " | "} label="DAYS" />
          <TimeBox value={hours + " | "} label="HOURS" />
          <TimeBox value={minutes + " | "} label="MINUTES" />
          <TimeBox value={seconds} label="SECONDS" />
        </div>

        <p className="mt4 f4 white-60">The clock never lies.</p>
      </div>
    </div>
  );
}

function TimeBox({ value, label }) {
  return (
    <div className="tc">
      <div className="relative inline-block">
        <div className="red fw9" style={{ fontSize: "10vw", lineHeight: 1 }}>
          {String(value).padStart(2, "0")}
        </div>
      </div>
      <p className="mt2 f4 white-70 tracked">{label}</p>
    </div>
  );
}

/* Add to CSS:
@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-30px); }
  100% { transform: translateY(0px); }
}

.shake { animation: shake 0.6s; }
@keyframes shake {
  0%,100%{ transform: translateX(0); }
  20%{ transform: translateX(-10px); }
  40%{ transform: translateX(10px); }
  60%{ transform: translateX(-10px); }
  80%{ transform: translateX(10px); }
}
*/
