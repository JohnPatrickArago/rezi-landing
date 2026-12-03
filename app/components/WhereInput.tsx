"use client";

import { useEffect, useRef, useState } from "react";

const places = ["Baguio", "Siargao", "El Nido, Palawan", "BGC, Taguig", "Panglao, Bohol"];
const PLACEHOLDER = "City, province, or landmark";

/**
 * "Where" field that types out a few destinations once, then settles on the normal placeholder.
 * Stops immediately if the visitor focuses the field or scrolls the hero away.
 */
export default function WhereInput({ className }: { className: string }) {
  const [text, setText] = useState("");
  const [running, setRunning] = useState(true);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!running) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let place = 0;
    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (place >= places.length) return setRunning(false);
      const word = places[place];
      if (reduce) {
        setText(word);
        place++;
        timer = setTimeout(tick, 2000);
        return;
      }
      if (!deleting) {
        setText(word.slice(0, ++i));
        if (i === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1400);
          return;
        }
        timer = setTimeout(tick, 70 + Math.random() * 50);
      } else {
        setText(word.slice(0, --i));
        if (i === 0) {
          deleting = false;
          place++;
          timer = setTimeout(tick, 300);
          return;
        }
        timer = setTimeout(tick, 30);
      }
    };
    timer = setTimeout(tick, 1100); // start after the hero has settled

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setRunning(false);
    });
    if (ref.current) io.observe(ref.current);

    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [running]);

  return (
    <span className="relative block">
      <input
        ref={ref}
        type="text"
        name="where"
        aria-label="Where"
        placeholder={running ? "" : PLACEHOLDER}
        onFocus={() => setRunning(false)}
        className={className}
      />
      {running && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 mt-0.5 flex items-center text-sm text-[#8a8e98]"
        >
          Try “{text}
          <span className="caret ml-px inline-block h-4 w-px bg-[#0e7a5f]" />
          {text && "”"}
        </span>
      )}
    </span>
  );
}
