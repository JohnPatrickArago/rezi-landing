import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";
import Nav from "./components/Nav";
import ListingBrowser from "./components/ListingBrowser";
import Reveal from "./components/Reveal";
import WhereInput from "./components/WhereInput";
import { destinations, faqs, peso, reviews } from "./data";

const quickSearches = [
  "Baguio this weekend",
  "Pet-friendly in Tagaytay",
  "Monthly stays in Cebu",
  "Beachfront in Panglao",
  "Near BGC offices",
];

const bookingSteps = [
  {
    when: "Thu, 10:42 PM",
    title: "You pick open dates",
    body: "The calendar only shows nights nobody else has. Choose them and see the full price, fees included, before you pay.",
  },
  {
    when: "Thu, 10:44 PM",
    title: "You pay in full or 30% down",
    body: "GCash, Maya, card, or InstaPay. Your dates are blocked for everyone else the moment payment clears.",
  },
  {
    when: "Thu, 10:44 PM",
    title: "The owner gets notified",
    body: "No approval step. They see your booking, your arrival time, and any notes you left.",
  },
  {
    when: "Fri, 9:00 AM",
    title: "Check-in details arrive",
    body: "Address, gate or lockbox code, Wi-Fi password, and parking notes, 24 hours before you arrive.",
  },
];

const footerLinks = [
  {
    heading: "Stay",
    links: ["Condos", "Houses", "Beach stays", "Mountain stays", "Monthly rentals"],
  },
  {
    heading: "Host",
    links: ["List your place", "Owner dashboard", "Pricing and fees", "Calendar sync", "Verification"],
  },
  {
    heading: "Support",
    links: ["Help center", "Cancellation options", "Report a listing", "Safety"],
  },
  {
    heading: "Rezi",
    links: ["About", "Careers", "Press", "Terms", "Privacy"],
  },
];

const labelClass =
  "text-[11px] font-semibold uppercase tracking-wide text-[#6b6f7a]";
const fieldClass =
  "mt-0.5 w-full bg-transparent text-sm text-[#0f1115] outline-none placeholder:text-[#8a8e98]";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero: the search is the hero */}
      <section className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-center px-6 py-14">
        <h1 className="settle max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-balance text-[#0f1115] sm:text-6xl">
          Rentals across the Philippines, with calendars that are actually up to date.
        </h1>
        <p className="settle mt-5 max-w-xl text-lg leading-relaxed text-[#5b5f6b]" style={{ "--d": "120ms" } as React.CSSProperties}>
          2,140 verified condos, houses, and beach stays. If a date shows as
          open, you can book it right now. No messaging to ask first.
        </p>

        <form
          action="#browse"
          style={{ "--d": "240ms" } as React.CSSProperties}
          className="settle mt-10 rounded-2xl border border-black/10 bg-white p-2 shadow-[0_20px_50px_-30px_rgba(15,17,21,0.35)]"
        >
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_0.9fr_auto] lg:divide-x lg:divide-black/8">
            <label className="flex flex-col rounded-xl px-4 py-2.5 focus-within:bg-black/[0.03]">
              <span className={labelClass}>Where</span>
              <WhereInput className={fieldClass} />
            </label>
            <label className="flex flex-col rounded-xl px-4 py-2.5 focus-within:bg-black/[0.03]">
              <span className={labelClass}>Check-in</span>
              <input type="date" name="checkin" className={fieldClass} />
            </label>
            <label className="flex flex-col rounded-xl px-4 py-2.5 focus-within:bg-black/[0.03]">
              <span className={labelClass}>Check-out</span>
              <input type="date" name="checkout" className={fieldClass} />
            </label>
            <label className="flex flex-col rounded-xl px-4 py-2.5 focus-within:bg-black/[0.03]">
              <span className={labelClass}>Guests</span>
              <select name="guests" defaultValue="2" className={fieldClass}>
                {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-center p-1 sm:col-span-2 lg:col-span-1 lg:pl-2">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f1115] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a2d34]"
              >
                <Search size={16} />
                Search stays
              </button>
            </div>
          </div>
        </form>

        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
          <span className="settle mr-1 text-[#6b6f7a]" style={{ "--d": "380ms" } as React.CSSProperties}>Popular right now:</span>
          {quickSearches.map((q, i) => (
            <a
              key={q}
              href="#browse"
              style={{ "--d": `${420 + i * 60}ms` } as React.CSSProperties}
              className="settle rounded-full bg-black/[0.04] px-3 py-1.5 text-[#3d414b] transition-colors hover:bg-black/[0.08]"
            >
              {q}
            </a>
          ))}
        </div>
      </section>

      {/* Listings */}
      <section id="browse" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
              Open for December
            </h2>
            <p className="mt-2 text-sm text-[#5b5f6b]">
              Stays with nights still free this month. Prices are per night, before fees.
            </p>
          </div>
          <a
            href="#browse"
            className="flex items-center gap-1 text-sm font-medium text-[#0f1115] underline-offset-4 hover:underline"
          >
            See all 2,140 stays <ArrowRight size={15} />
          </a>
        </div>
        <div className="mt-8">
          <ListingBrowser />
        </div>
      </section>

      {/* Destinations: a list people scan, not a grid of tiles */}
      <section id="destinations" className="scroll-mt-20 border-t border-black/[0.06]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
              Where people are booking
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5b5f6b]">
              Starting prices are the lowest open nightly rate this month.
              Travel times are from Manila.
            </p>
          </div>
          <Reveal as="ul" className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10">
            {destinations.map((d, i) => (
              <li
                key={d.city}
                className="reveal-item"
                style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
              >
                <a
                  href="#browse"
                  className="group flex items-center justify-between gap-4 border-b border-black/[0.07] py-4"
                >
                  <div>
                    <p className="font-semibold text-[#0f1115] group-hover:underline group-hover:underline-offset-4">
                      {d.city}
                      <span className="font-normal text-[#8a8e98]">, {d.region}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#6b6f7a]">
                      {d.stays} stays · {d.drive}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm tabular-nums text-[#3d414b]">
                    from <span className="font-semibold text-[#0f1115]">{peso(d.from)}</span>
                  </p>
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Availability: plain statements, no mock widget */}
      <section className="bg-[#f5f6f4]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-balance text-[#0f1115] sm:text-4xl">
              Open means open. Booked means booked.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#5b5f6b]">
              A night disappears from a listing the second someone pays for
              it, on Rezi or on any site the owner syncs with.
            </p>
          </div>
          <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {[
              {
                t: "Calendars sync every 15 minutes",
                d: "Owners who also list elsewhere link those calendars, so a night booked on another site is closed here too.",
              },
              {
                t: "The full price, before you pay",
                d: "Nightly rate, cleaning fee, and the 6% service fee are listed separately at checkout. Nothing is added after.",
              },
              {
                t: "Your dates are held while you pay",
                d: "Once you start checkout, the nights are reserved for you for 10 minutes so no one else can take them.",
              },
            ].map((item) => (
              <div key={item.t} className="grid gap-1 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="font-semibold text-[#0f1115]">{item.t}</dt>
                <dd className="text-sm leading-relaxed text-[#5b5f6b]">{item.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How booking works: the times carry real information */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 sm:py-24">
        <h2 className="max-w-xl text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
          A booking from Manila to Baguio, start to finish
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5b5f6b]">
          What happened when Angela booked Pine Ridge Cabin for a Friday
          arrival, the night before.
        </p>
        <Reveal as="ol" className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {bookingSteps.map((s, i) => (
            <li key={s.title} className="relative pt-5">
              <span
                aria-hidden
                className="rule absolute inset-x-0 top-0 h-0.5 bg-[#0f1115]"
                style={{ "--d": `${i * 220}ms` } as React.CSSProperties}
              />
              <div className="reveal-item" style={{ "--d": `${i * 220 + 150}ms` } as React.CSSProperties}>
              <p className="text-xs font-medium tabular-nums text-[#0e7a5f]">{s.when}</p>
              <h3 className="mt-2 font-semibold text-[#0f1115]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5b5f6b]">{s.body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      {/* Owners */}
      <section id="owners" className="scroll-mt-16 bg-[#0f1115] text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Own a condo, house, or room? Stop running it from your phone notes.
            </h2>
            <div>
              <p className="max-w-md leading-relaxed text-[#b9bcc4]">
                One calendar for every site you list on, payouts to your bank
                or GCash, and guests who have already paid before they arrive.
              </p>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f1115] transition-colors hover:bg-white/90"
              >
                List your place <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {[
              { v: "Free to list", n: "No setup fee and no monthly plan." },
              { v: "8% per booking", n: "Taken only from stays that are confirmed and paid." },
              { v: "Paid 24 hours after check-in", n: "To your bank account or GCash." },
              { v: "Live in about 2 days", n: "A person on our team checks every listing first." },
            ].map((x) => (
              <div key={x.v} className="border-b border-white/15 py-6 pr-6 lg:border-b-0">
                <dt className="font-semibold text-white">{x.v}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#b9bcc4]">{x.n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <h2 className="text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
          From people who&apos;ve stayed and hosted
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <figure>
            <blockquote className="text-2xl font-medium leading-snug tracking-tight text-balance text-[#0f1115] sm:text-3xl">
              &ldquo;{reviews[0].quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="font-semibold text-[#0f1115]">{reviews[0].name}</span>
              <span className="text-[#6b6f7a]"> · {reviews[0].trip}</span>
            </figcaption>
          </figure>
          <div className="space-y-10 lg:border-l lg:border-black/8 lg:pl-10">
            {reviews.slice(1).map((r) => (
              <figure key={r.name}>
                <blockquote className="leading-relaxed text-[#3d414b]">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-sm">
                  <span className="font-semibold text-[#0f1115]">{r.name}</span>
                  <span className="text-[#6b6f7a]"> · {r.trip}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-black/[0.06]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
              Questions before you book
            </h2>
            <p className="mt-3 text-sm text-[#5b5f6b]">
              Something else? Message support at{" "}
              <a href="#" className="font-medium text-[#0f1115] underline underline-offset-4">
                help@rezi.ph
              </a>
              , 8 AM to 10 PM daily.
            </p>
          </div>
          <div className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium text-[#0f1115] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    size={18}
                    className="shrink-0 text-[#6b6f7a] transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-[#5b5f6b]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing: two audiences, two actions */}
      <section className="mx-auto max-w-6xl px-6 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-black/10 md:grid-cols-2">
          <a href="#browse" className="group p-8 transition-colors hover:bg-black/[0.02] sm:p-10">
            <p className="text-sm text-[#6b6f7a]">Going somewhere?</p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-[#0f1115]">
              Find a stay <ArrowUpRight size={22} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
            <p className="mt-2 text-sm text-[#5b5f6b]">Nights from {peso(1200)} in 38 provinces.</p>
          </a>
          <a
            href="#owners"
            className="group border-t border-black/10 bg-[#f5f6f4] p-8 transition-colors hover:bg-[#eef0ec] sm:p-10 md:border-l md:border-t-0"
          >
            <p className="text-sm text-[#6b6f7a]">Have a place to rent out?</p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-[#0f1115]">
              List it free <ArrowUpRight size={22} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
            <p className="mt-2 text-sm text-[#5b5f6b]">You pay 8% only when a booking is confirmed.</p>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/[0.06] bg-[#fafaf9]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.5fr_repeat(4,1fr)]">
            <div className="col-span-2 md:col-span-1">
              <p className="text-lg font-bold tracking-tight text-[#0f1115]">Rezi</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6b6f7a]">
                Short and long stays across the Philippines, booked straight
                from the owner&apos;s calendar.
              </p>
            </div>
            {footerLinks.map((col) => (
              <div key={col.heading}>
                <p className="text-sm font-semibold text-[#0f1115]">{col.heading}</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[#5b5f6b] hover:text-[#0f1115]">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-2 border-t border-black/[0.06] pt-6 text-xs text-[#6b6f7a] sm:flex-row sm:justify-between">
            <p>© 2026 Rezi. Prices in Philippine pesos (PHP).</p>
            <p>Unit 12B, Sample Tower, Ayala Ave, Makati City · placeholder address</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
