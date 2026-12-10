"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  RotateCcw,
  Users,
} from "lucide-react";
import venues from "@/data/venues.json";
import demoData from "@/data/demo-bookings.json";

const EVENT_TYPES = [
  "Marriage",
  "Reception",
  "Betrothal",
  "Puberty Function",
  "Meetings",
  "Small Function",
];

const STEPS = [
  "Select Venue",
  "Event & Guests",
  "Select Dates",
  "Sample Contact",
  "Review & WhatsApp",
  "Confirmation",
];

function buildMonthDays(year: number, monthIndex: number) {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: Array<{ day: number; iso: string } | null> = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const mm = String(monthIndex + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    cells.push({ day: d, iso: `${year}-${mm}-${dd}` });
  }
  return cells;
}

export function BookingWizard() {
  const searchParams = useSearchParams();
  const initialVenueSlug = searchParams.get("venue") || "main-marriage-hall";
  const initialVenue =
    venues.find((v) => v.slug === initialVenueSlug)?.name ||
    "Main Marriage Hall";

  const [step, setStep] = useState(1);
  const [selectedVenue, setSelectedVenue] = useState(initialVenue);
  const [eventType, setEventType] = useState(
    searchParams.get("event") || "Marriage"
  );
  const [guestCount, setGuestCount] = useState(
    Number(searchParams.get("guests")) || 600
  );
  const [startDate, setStartDate] = useState(
    searchParams.get("date") || "2026-12-22"
  );
  const [endDate, setEndDate] = useState(
    searchParams.get("date") || "2026-12-22"
  );
  const [session, setSession] = useState("Muhurtham + Full Day");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const monthCells = useMemo(() => buildMonthDays(2026, 11), []);

  const getDateStatus = (iso: string) => {
    if (iso === startDate || iso === endDate) return "selected";
    const found = demoData.calendarEvents.find(
      (ev) => ev.date === iso && ev.venue === selectedVenue
    );
    if (found) return found.status;
    return "available";
  };

  const handleDateClick = (iso: string, status: string) => {
    if (status === "booked") return;
    if (!startDate || (startDate && endDate && startDate !== endDate)) {
      setStartDate(iso);
      setEndDate(iso);
    } else if (iso < startDate) {
      setStartDate(iso);
    } else {
      setEndDate(iso);
    }
  };

  const whatsappMessage = useMemo(() => {
    return [
      `Namaskaram Shankar Mahal Team,`,
      `I would like to enquire about availability (Demo Preview):`,
      `• Venue: ${selectedVenue}`,
      `• Event: ${eventType}`,
      `• Dates: ${startDate} to ${endDate} (${session})`,
      `• Estimated Guests: ${guestCount}`,
      `• Contact: ${customerName || "Sample Guest"} (${
        customerPhone || "+91 9XXXX XXXXX"
      })`,
      notes ? `• Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    selectedVenue,
    eventType,
    startDate,
    endDate,
    session,
    guestCount,
    customerName,
    customerPhone,
    notes,
  ]);

  const fillSampleCustomer = () => {
    setCustomerName("Raghavan K. (Sample)");
    setCustomerPhone("+91 98422 00999");
    setCustomerEmail("sample.family@example.com");
    setNotes("Interested in 3 A/C guest rooms + Shankar Bhavan lunch order.");
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(whatsappMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetWizard = () => {
    setStep(1);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
    setNotes("");
  };

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-amber-700/30 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" />
          <span>
            <strong>Simulated Demo Mode:</strong> All calendar availability is
            sample data only. No real enquiry or reservation is transmitted to
            Shankar Mahal.
          </span>
        </div>
      </div>

      {/* Stepper */}
      <div className="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {STEPS.map((label, index) => {
          const num = index + 1;
          const active = step === num;
          const done = step > num;
          return (
            <button
              key={label}
              type="button"
              onClick={() => num < step && setStep(num)}
              disabled={num > step}
              className={`min-w-0 rounded-sm border px-2.5 py-2.5 text-left transition-colors ${
                active
                  ? "border-maroon bg-maroon text-white"
                  : done
                  ? "border-gold/50 bg-sand text-charcoal cursor-pointer"
                  : "border-gold/20 bg-white/60 text-muted cursor-not-allowed"
              }`}
            >
              <p className="text-[10px] uppercase tracking-widest opacity-80">
                Step {num}
              </p>
              <p className="text-xs font-semibold truncate">{label}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-sm border border-gold/35 bg-white p-6 sm:p-10 shadow-sm">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                1. Choose Your Venue
              </h2>
              <p className="mt-1 text-sm text-muted">
                Select one of Shankar Mahal’s three verified spaces on
                Perundurai Road.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {venues.map((v) => {
                const active = selectedVenue === v.name;
                return (
                  <button
                    key={v.slug}
                    type="button"
                    onClick={() => setSelectedVenue(v.name)}
                    className={`rounded-sm border p-5 text-left transition-all ${
                      active
                        ? "border-maroon bg-sand/60 ring-1 ring-maroon"
                        : "border-gold/30 bg-ivory/40 hover:border-gold"
                    }`}
                  >
                    <p className="text-[11px] uppercase tracking-wider text-gold font-semibold">
                      {v.seatingCapacity}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-charcoal">
                      {v.name}
                    </p>
                    <p className="mt-2 text-xs text-muted">{v.diningCapacity}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                2. Event Type &amp; Guest Count
              </h2>
              <p className="mt-1 text-sm text-muted">
                Tell us what you are celebrating at {selectedVenue}.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {EVENT_TYPES.map((ev) => (
                <button
                  key={ev}
                  type="button"
                  onClick={() => setEventType(ev)}
                  className={`rounded-sm border px-4 py-3 text-sm font-medium transition-colors ${
                    eventType === ev
                      ? "border-maroon bg-maroon text-white"
                      : "border-gold/30 bg-ivory/40 text-charcoal hover:border-maroon"
                  }`}
                >
                  {ev}
                </button>
              ))}
            </div>
            <div className="pt-2">
              <label
                htmlFor="wizard-guests"
                className="flex items-center justify-between text-sm font-semibold text-charcoal mb-2"
              >
                <span className="inline-flex items-center gap-2">
                  <Users className="h-4 w-4 text-maroon" />
                  Estimated Guest Count
                </span>
                <span className="font-serif text-2xl text-maroon">
                  {guestCount.toLocaleString("en-IN")} Guests
                </span>
              </label>
              <input
                id="wizard-guests"
                type="range"
                min={50}
                max={2000}
                step={25}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full accent-[#6B1D2F]"
              />
              <div className="flex justify-between text-xs text-muted mt-1">
                <span>50</span>
                <span>500</span>
                <span>1,000</span>
                <span>2,000 (Peak)</span>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-charcoal">
                  3. Select Preferred Dates (December 2026 Demo)
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Simulated calendar for <strong>{selectedVenue}</strong>. Click
                  an available date (or range).
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-emerald-100 border border-emerald-500" />
                  Available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-rose-100 border border-rose-400" />
                  Booked (Sample)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-amber-100 border border-amber-500" />
                  Pending (Sample)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-maroon" />
                  Selected
                </span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-wider text-muted">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {monthCells.map((cell, i) => {
                if (!cell) return <div key={`empty-${i}`} />;
                const status = getDateStatus(cell.iso);
                const styles =
                  status === "selected"
                    ? "bg-maroon text-white border-maroon font-semibold"
                    : status === "booked"
                    ? "bg-rose-50 text-rose-400 border-rose-200 cursor-not-allowed line-through"
                    : status === "pending"
                    ? "bg-amber-50 text-amber-800 border-amber-300 hover:border-maroon"
                    : "bg-emerald-50/70 text-charcoal border-emerald-300 hover:border-maroon";
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={status === "booked"}
                    onClick={() => handleDateClick(cell.iso, status)}
                    className={`rounded-sm border py-3 text-sm transition-colors ${styles}`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-sm border border-gold/30 bg-ivory/60 p-3.5 text-sm">
                <span className="text-xs uppercase tracking-wider text-muted block">
                  Selected Range
                </span>
                <span className="font-semibold text-charcoal">
                  {startDate} → {endDate}
                </span>
              </div>
              <div>
                <label
                  htmlFor="session-select"
                  className="block text-xs uppercase tracking-wider text-muted mb-1"
                >
                  Session Preference
                </label>
                <select
                  id="session-select"
                  value={session}
                  onChange={(e) => setSession(e.target.value)}
                  className="w-full rounded-sm border border-gold/40 bg-white px-3 py-2.5 text-sm"
                >
                  <option>Muhurtham + Full Day</option>
                  <option>Morning Muhurtham Only</option>
                  <option>Evening Reception Only</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-charcoal">
                  4. Sample Customer Information
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Demo preview only — please enter fictional sample details.
                </p>
              </div>
              <button
                type="button"
                onClick={fillSampleCustomer}
                className="rounded-sm border border-gold/50 bg-sand/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-maroon"
              >
                Fill Sample Details
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  Booking Person Name / பெயர்
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Raghavan K. (Sample)"
                  className="w-full rounded-sm border border-gold/40 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  Mobile / WhatsApp Number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g., +91 98422 00999"
                  className="w-full rounded-sm border border-gold/40 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="sample@example.com"
                  className="w-full rounded-sm border border-gold/40 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                  Rooms, Dining &amp; Visit Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention A/C room requirements, dormitory, or Shankar Bhavan catering..."
                  className="w-full rounded-sm border border-gold/40 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal">
                5. Review Enquiry &amp; WhatsApp Preview
              </h2>
              <p className="mt-1 text-sm text-muted">
                Verify your selections and preview the structured WhatsApp
                message generated for the venue manager.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-sm border border-gold/30 bg-ivory/60 p-5 space-y-3 text-sm">
                <p className="text-xs uppercase tracking-wider text-gold font-semibold">
                  Enquiry Summary
                </p>
                <p>
                  <strong>Venue:</strong> {selectedVenue}
                </p>
                <p>
                  <strong>Event:</strong> {eventType}
                </p>
                <p>
                  <strong>Dates:</strong> {startDate} to {endDate} ({session})
                </p>
                <p>
                  <strong>Guests:</strong> {guestCount.toLocaleString("en-IN")}
                </p>
                <p>
                  <strong>Contact:</strong> {customerName || "Sample Guest"} •{" "}
                  {customerPhone || "+91 9XXXX XXXXX"}
                </p>
              </div>

              <div className="rounded-sm border border-emerald-700/30 bg-emerald-50/50 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Message Preview (Demo)
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? "Copied!" : "Copy Text"}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-charcoal bg-white p-3.5 rounded-sm border border-emerald-700/20">
                  {whatsappMessage}
                </pre>
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="py-6 text-center space-y-5 max-w-xl mx-auto">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
              Simulated Enquiry Confirmation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Enquiry Preview Recorded (Demo Only)
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Reference <strong className="text-charcoal">#SM-DEMO-2026</strong>{" "}
              for <strong>{selectedVenue}</strong> ({startDate} to {endDate}).
              No actual reservation or message was sent to Shankar Mahal.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-3">
              <button
                type="button"
                onClick={resetWizard}
                className="inline-flex items-center gap-2 rounded-sm border border-gold/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-maroon"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Start Another Demo Enquiry
              </button>
              <Link
                href="/admin-demo"
                className="inline-flex items-center gap-2 rounded-sm bg-maroon px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark"
              >
                View in Admin Dashboard Demo
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {step < 6 && (
          <div className="mt-8 flex items-center justify-between border-t border-gold/20 pt-6">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(6, s + 1))}
              className="inline-flex items-center gap-2 rounded-sm bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark transition-colors"
            >
              {step === 5 ? (
                <>
                  <Check className="h-4 w-4 text-gold-light" />
                  Confirm Simulated Enquiry
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
