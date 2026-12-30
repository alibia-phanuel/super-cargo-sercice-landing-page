"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const subscribe = () => () => {};

// Retourne l'année à fêter, ou 0 si la bannière doit rester cachée.
function getYear() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Douala",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());

  const value = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);

  // Pour tester hors janvier : ajouter ?apercu-banniere à l'adresse
  const preview = window.location.search.includes("apercu-banniere");

  if (value("month") === 1) return value("year");
  return preview ? value("year") + 1 : 0;
}

const COLORS = ["#facc15", "#ef4444", "#38bdf8", "#4ade80", "#ffffff"];
const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  color: COLORS[i % COLORS.length],
  delay: (i % 6) * 0.45,
  duration: 2.4 + (i % 4) * 0.4,
}));

export default function NewYearBanner() {
  const year = useSyncExternalStore(subscribe, getYear, () => 0);
  const [closed, setClosed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {year > 0 && !closed && (
        <motion.aside
          aria-label={`Vœux ${year}`}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 120 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 120 }}
          transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.6 }}
          className="fixed bottom-28 left-4 right-4 z-40 overflow-hidden rounded-2xl bg-[#001242] text-white shadow-2xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md"
        >
          {!reduceMotion &&
            CONFETTI.map((c, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 h-2.5 w-1.5 rounded-sm"
                style={{ left: c.left, backgroundColor: c.color }}
                initial={{ y: -20, rotate: 0 }}
                animate={{ y: 160, rotate: 360 }}
                transition={{
                  duration: c.duration,
                  delay: c.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

          <div className="relative flex items-center gap-4 p-5 pr-12">
            <motion.span
              aria-hidden="true"
              className="text-4xl"
              animate={reduceMotion ? undefined : { rotate: [0, -15, 15, -10, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5 }}
            >
              🎉
            </motion.span>
            <div>
              <p className="text-xl font-bold">Bonne année {year} !</p>
              <p className="text-sm text-white/80">
                Toute l’équipe Super Cargo Service vous souhaite une excellente année.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setClosed(true)}
            aria-label="Fermer"
            className="absolute right-3 top-3 rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}