const days = Array.from({ length: 30 }, (_, i) => i + 1);
const booked = new Set([3, 4, 5, 12, 13, 19, 20, 21, 27]);

export default function AvailabilityCalendar() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-black/8 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,17,21,0.35)]">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#0f1115]">March 2026</span>
        <span className="text-xs text-[#8a8e98]">Skyline View Condo</span>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1.5 text-center text-[10px] font-medium text-[#8a8e98]">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={`${d}-${i}`}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day) => (
          <span
            key={day}
            className={`flex h-8 items-center justify-center rounded-lg text-xs font-medium ${
              booked.has(day)
                ? "bg-black/5 text-[#b3b6bd] line-through"
                : "bg-[#0e7a5f]/8 text-[#0e7a5f]"
            }`}
          >
            {day}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4 text-xs text-[#5b5f6b]">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0e7a5f]/20" />
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-black/10" />
          Booked
        </span>
      </div>
    </div>
  );
}
