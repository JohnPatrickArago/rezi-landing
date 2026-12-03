// Placeholder content for the landing page. Swap for real data when the API is ready.

export type Category = "Condos" | "Houses" | "Beach" | "Mountain" | "Monthly";

export type Listing = {
  id: string;
  title: string;
  location: string;
  category: Category;
  price: number; // PHP per night
  rating: number;
  reviews: number;
  guests: number;
  beds: number;
  photo: string;
  focus: string; // object-position, so reused placeholder photos crop differently
  status: { label: string; tone: "open" | "limited" };
  host: string;
};

export const listings: Listing[] = [
  {
    id: "grand-loft",
    title: "The Grand Loft",
    location: "Salcedo Village, Makati",
    category: "Condos",
    price: 3200,
    rating: 4.92,
    reviews: 184,
    guests: 4,
    beds: 2,
    photo: "/listing-1.jpg",
    focus: "50% 40%",
    status: { label: "Open this weekend", tone: "open" },
    host: "Hosted by Carla M.",
  },
  {
    id: "riverside-flat",
    title: "Riverside Heritage Flat",
    location: "Calle Real, Iloilo City",
    category: "Houses",
    price: 2400,
    rating: 4.87,
    reviews: 96,
    guests: 3,
    beds: 1,
    photo: "/listing-2.jpg",
    focus: "30% 50%",
    status: { label: "Open this weekend", tone: "open" },
    host: "Hosted by Paolo & Jen",
  },
  {
    id: "skyline-condo",
    title: "Skyline View Condo",
    location: "High Street, BGC",
    category: "Condos",
    price: 4500,
    rating: 4.95,
    reviews: 241,
    guests: 4,
    beds: 2,
    photo: "/listing-3.jpg",
    focus: "70% 50%",
    status: { label: "3 dates left in December", tone: "limited" },
    host: "Hosted by Rezi Plus",
  },
  {
    id: "pine-cabin",
    title: "Pine Ridge Cabin",
    location: "Camp John Hay, Baguio",
    category: "Mountain",
    price: 3850,
    rating: 4.9,
    reviews: 132,
    guests: 6,
    beds: 3,
    photo: "/listing-3.jpg",
    focus: "15% 80%",
    status: { label: "2 dates left in December", tone: "limited" },
    host: "Hosted by Benjie A.",
  },
  {
    id: "alona-studio",
    title: "Alona Beachfront Studio",
    location: "Panglao, Bohol",
    category: "Beach",
    price: 2950,
    rating: 4.81,
    reviews: 77,
    guests: 2,
    beds: 1,
    photo: "/listing-2.jpg",
    focus: "80% 70%",
    status: { label: "Open this weekend", tone: "open" },
    host: "Hosted by Marites D.",
  },
  {
    id: "lahug-1br",
    title: "Lahug 1BR for Long Stays",
    location: "Lahug, Cebu City",
    category: "Monthly",
    price: 1450,
    rating: 4.78,
    reviews: 58,
    guests: 2,
    beds: 1,
    photo: "/listing-1.jpg",
    focus: "50% 90%",
    status: { label: "Available from Jan 6", tone: "open" },
    host: "Hosted by Rico S.",
  },
  {
    id: "tagaytay-house",
    title: "Ridge House with Taal View",
    location: "Tagaytay, Cavite",
    category: "Houses",
    price: 6800,
    rating: 4.93,
    reviews: 203,
    guests: 10,
    beds: 4,
    photo: "/listing-3.jpg",
    focus: "40% 20%",
    status: { label: "1 date left in December", tone: "limited" },
    host: "Hosted by the Santos family",
  },
  {
    id: "elnido-hut",
    title: "Corong-Corong Garden Hut",
    location: "El Nido, Palawan",
    category: "Beach",
    price: 3400,
    rating: 4.86,
    reviews: 119,
    guests: 3,
    beds: 2,
    photo: "/listing-2.jpg",
    focus: "10% 40%",
    status: { label: "Open this weekend", tone: "open" },
    host: "Hosted by Liza G.",
  },
];

export const categories: ("All" | Category)[] = [
  "All",
  "Condos",
  "Houses",
  "Beach",
  "Mountain",
  "Monthly",
];

export const destinations = [
  { city: "Makati", region: "Metro Manila", stays: 312, from: 1850, drive: "City" },
  { city: "Baguio", region: "Benguet", stays: 198, from: 1600, drive: "5 hrs from Manila" },
  { city: "Tagaytay", region: "Cavite", stays: 154, from: 2200, drive: "1.5 hrs from Manila" },
  { city: "Cebu City", region: "Cebu", stays: 241, from: 1200, drive: "1 hr flight" },
  { city: "Panglao", region: "Bohol", stays: 87, from: 2100, drive: "1 hr 20 min flight" },
  { city: "El Nido", region: "Palawan", stays: 66, from: 2600, drive: "1 hr 25 min flight" },
  { city: "Iloilo City", region: "Iloilo", stays: 73, from: 1350, drive: "1 hr flight" },
  { city: "La Union", region: "San Juan", stays: 102, from: 1900, drive: "5 hrs from Manila" },
];

export const reviews = [
  {
    quote:
      "We booked the Baguio cabin at 11pm on a Thursday and had the gate code by Friday morning. No one asked us to 'PM for availability.' The calendar was right.",
    name: "Angela R.",
    trip: "Pine Ridge Cabin · 3 nights in November",
  },
  {
    quote:
      "I stay in Cebu for work two weeks a month. The monthly rate saved me about ₱9,000 versus the hotel, and the Wi-Fi speed on the listing was accurate.",
    name: "Marco T.",
    trip: "Lahug 1BR · monthly since August",
  },
  {
    quote:
      "Before Rezi I tracked three listings in a notebook and a Facebook page. Double bookings stopped the first month.",
    name: "Liza G.",
    trip: "Owner · 2 listings in El Nido",
  },
];

export const faqs = [
  {
    q: "Is the price I see the price I pay?",
    a: "The nightly rate plus a cleaning fee set by the owner and a 6% Rezi service fee. All three are shown as separate lines before you pay. There are no charges after checkout.",
  },
  {
    q: "How do I pay?",
    a: "GCash, Maya, debit or credit card, or bank transfer through InstaPay. You can pay in full or pay a 30% deposit now and the rest 7 days before check-in.",
  },
  {
    q: "What happens if I need to cancel?",
    a: "Each listing shows its policy before you book. Most are Flexible (full refund up to 48 hours before check-in) or Moderate (full refund up to 5 days before).",
  },
  {
    q: "How are listings verified?",
    a: "Owners submit a valid ID and proof they can rent out the unit (title, lease, or building-admin letter). A Rezi team member reviews every listing before it goes live.",
  },
  {
    q: "What does it cost to list my place?",
    a: "Nothing up front. Rezi keeps 8% of each confirmed booking. Payouts go to your bank or GCash 24 hours after the guest checks in.",
  },
  {
    q: "Can I sync my calendar with other sites?",
    a: "Yes. Import and export iCal links so dates booked elsewhere are blocked on Rezi within 15 minutes, and vice versa.",
  },
];

export const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;
