import { ArrowRight, Search } from "lucide-react";
import Nav from "./components/Nav";
import AvailabilityCalendar from "./components/AvailabilityCalendar";

const listings = [
  {
    title: "The Grand Loft",
    location: "Makati, Metro Manila",
    price: "₱3,200",
    photo: "/listing-1.jpg",
    status: "Available now",
  },
  {
    title: "Riverside Heritage Flat",
    location: "Iloilo City",
    price: "₱2,400",
    photo: "/listing-2.jpg",
    status: "Available now",
  },
  {
    title: "Skyline View Condo",
    location: "BGC, Taguig",
    price: "₱4,500",
    photo: "/listing-3.jpg",
    status: "3 dates left this month",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero — search-first, not a photo hero */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-16 text-center sm:pt-20">
        <h1 className="mx-auto max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#0f1115] sm:text-5xl">
          Find your next stay, without the back-and-forth
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-[#5b5f6b]">
          Browse real rentals, check availability in real time, and book
          instantly — no phone tag, no waiting for a reply.
        </p>

        {/* Search card */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-black/8 bg-white p-3 shadow-[0_30px_70px_-40px_rgba(15,17,21,0.3)] sm:p-4">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.4fr_1fr_1fr_1fr_auto] sm:gap-0 sm:divide-x sm:divide-black/8">
            <label className="flex flex-col px-3 py-2 text-left">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8a8e98]">
                Location
              </span>
              <input
                type="text"
                placeholder="Where are you headed?"
                className="mt-0.5 bg-transparent text-sm text-[#0f1115] outline-none placeholder:text-[#b3b6bd]"
              />
            </label>
            <label className="flex flex-col px-3 py-2 text-left">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8a8e98]">
                Check-in
              </span>
              <input
                type="text"
                placeholder="Add date"
                className="mt-0.5 bg-transparent text-sm text-[#0f1115] outline-none placeholder:text-[#b3b6bd]"
              />
            </label>
            <label className="flex flex-col px-3 py-2 text-left">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8a8e98]">
                Check-out
              </span>
              <input
                type="text"
                placeholder="Add date"
                className="mt-0.5 bg-transparent text-sm text-[#0f1115] outline-none placeholder:text-[#b3b6bd]"
              />
            </label>
            <label className="flex flex-col px-3 py-2 text-left">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#8a8e98]">
                Guests
              </span>
              <input
                type="text"
                placeholder="Add guests"
                className="mt-0.5 bg-transparent text-sm text-[#0f1115] outline-none placeholder:text-[#b3b6bd]"
              />
            </label>
            <div className="flex items-center px-1 py-1 sm:px-2">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f1115] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#26292f] sm:w-auto sm:rounded-full"
              >
                <Search size={15} />
                <span className="sm:hidden">Search</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular rentals — real photos, info below image (not overlay) */}
      <section id="browse" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
              Popular rentals
            </h2>
            <p className="mt-2 text-sm text-[#5b5f6b]">
              Example listings — real availability updates in real time.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {listings.map((listing) => (
            <div key={listing.title}>
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-black/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={listing.photo}
                  alt={listing.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-[#0f1115]">
                    {listing.title}
                  </h3>
                  <p className="text-sm text-[#8a8e98]">{listing.location}</p>
                </div>
                <p className="shrink-0 text-sm font-semibold text-[#0f1115]">
                  {listing.price}
                  <span className="font-normal text-[#8a8e98]">/night</span>
                </p>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#0e7a5f]">
                {listing.status}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Real-time availability feature */}
      <section className="bg-[#f7f8fa]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#0e7a5f]">
              REAL-TIME AVAILABILITY
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0f1115]">
              See what&apos;s actually open, right now
            </h2>
            <p className="mt-4 max-w-md text-[#5b5f6b]">
              No more messaging back and forth to ask if a date is free.
              Every listing&apos;s calendar updates the moment a booking is
              made, so what you see is what you can book.
            </p>
          </div>
          <div className="flex justify-center">
            <AvailabilityCalendar />
          </div>
        </div>
      </section>

      {/* Why Rezi — plain typography strip, no cards */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 className="text-center text-2xl font-bold tracking-tight text-[#0f1115] sm:text-3xl">
          Why renters and owners use Rezi
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 divide-y divide-black/8 sm:grid-cols-3 sm:gap-8 sm:divide-x sm:divide-y-0">
          <div className="pt-0 text-center sm:px-6">
            <h3 className="font-semibold text-[#0f1115]">Instant Booking</h3>
            <p className="mt-2 text-sm text-[#5b5f6b]">
              Reserve a confirmed date the moment you find it, no approval
              wait.
            </p>
          </div>
          <div className="pt-8 text-center sm:px-6 sm:pt-0">
            <h3 className="font-semibold text-[#0f1115]">
              Verified Listings
            </h3>
            <p className="mt-2 text-sm text-[#5b5f6b]">
              Every rental is confirmed by its owner before it goes live.
            </p>
          </div>
          <div className="pt-8 text-center sm:px-6 sm:pt-0">
            <h3 className="font-semibold text-[#0f1115]">
              One Place to Manage It All
            </h3>
            <p className="mt-2 text-sm text-[#5b5f6b]">
              Owners track bookings and availability without juggling
              spreadsheets.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="bg-[#0f1115]">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center sm:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your next stay is a search away
          </h2>
          <div className="mt-8">
            <a
              href="#browse"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f1115] transition-colors hover:bg-white/90"
            >
              Browse Rentals
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/5">
        <div className="mx-auto max-w-6xl px-6 py-10 text-center text-sm text-[#8a8e98]">
          © 2026 Rezi
        </div>
      </footer>
    </div>
  );
}
