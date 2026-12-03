"use client";

import { useState } from "react";
import { Heart, Star, Users, BedDouble } from "lucide-react";
import { categories, listings, peso } from "../data";

export default function ListingBrowser() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const shown =
    active === "All" ? listings : listings.filter((l) => l.category === active);

  const toggleSave = (id: string) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter rentals by type"
        className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0"
      >
        {categories.map((c) => {
          const count =
            c === "All" ? listings.length : listings.filter((l) => l.category === c).length;
          const isActive = c === active;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-[border-color] ${
                isActive
                  ? "border-[#0f1115] bg-[#0f1115] text-white"
                  : "border-black/10 text-[#3d414b] hover:border-black/30"
              }`}
            >
              {c}
              <span className={`ml-1.5 tabular-nums ${isActive ? "text-white/60" : "text-[#8a8e98]"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((l, i) => {
          const isSaved = saved.has(l.id);
          return (
            <li
              key={l.id}
              className="card-in group"
              style={{ "--d": `${Math.min(i, 7) * 50}ms` } as React.CSSProperties}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={l.photo}
                  alt={`${l.title}, ${l.location}`}
                  style={{ objectPosition: l.focus }}
                  className="h-full w-full scale-[1.15] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.2]"
                />
                <button
                  type="button"
                  aria-pressed={isSaved}
                  aria-label={isSaved ? `Remove ${l.title} from saved` : `Save ${l.title}`}
                  onClick={() => toggleSave(l.id)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0f1115] shadow-[0_2px_8px_rgba(15,17,21,0.15)] transition-transform hover:scale-105 active:scale-95"
                >
                  <Heart
                    key={isSaved ? "on" : "off"}
                    size={16}
                    className={isSaved ? "pop fill-[#d6455d] text-[#d6455d]" : ""}
                  />
                </button>
              </div>

              <h3 className="mt-3 font-semibold leading-snug text-[#0f1115]">{l.title}</h3>
              <div className="flex items-start justify-between gap-3">
                <p className="min-w-0 truncate text-sm text-[#6b6f7a]">{l.location}</p>
                <p className="flex shrink-0 items-center gap-1 text-sm tabular-nums text-[#0f1115]">
                  <Star size={13} className="fill-[#0f1115]" />
                  {l.rating.toFixed(2)}
                  <span className="text-[#8a8e98]">({l.reviews})</span>
                </p>
              </div>

              <p className="mt-1 flex items-center gap-3 text-xs text-[#6b6f7a]">
                <span className="flex items-center gap-1">
                  <Users size={12} /> {l.guests} guests
                </span>
                <span className="flex items-center gap-1">
                  <BedDouble size={12} /> {l.beds} {l.beds === 1 ? "bedroom" : "bedrooms"}
                </span>
              </p>

              <div className="mt-2 flex items-baseline justify-between">
                <p className="text-sm tabular-nums text-[#0f1115]">
                  <span className="font-semibold">{peso(l.price)}</span>
                  <span className="text-[#6b6f7a]">
                    {l.category === "Monthly" ? " /night, monthly rate" : " /night"}
                  </span>
                </p>
              </div>
              <p
                className={`mt-1 text-xs font-medium ${
                  l.status.tone === "open" ? "text-[#0e7a5f]" : "text-[#b4540a]"
                }`}
              >
                {l.status.label}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
