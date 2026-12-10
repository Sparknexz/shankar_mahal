"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Calendar,
  CreditCard,
  Inbox,
  LayoutDashboard,
  Plus,
  RotateCcw,
  Search,
  Users,
  X,
} from "lucide-react";
import initialDemo from "@/data/demo-bookings.json";
import venues from "@/data/venues.json";

type Booking = (typeof initialDemo.bookings)[number];
type Enquiry = (typeof initialDemo.enquiries)[number];

const STORAGE_KEY = "shankar_mahal_admin_demo_v1";

type TabId =
  | "overview"
  | "calendar"
  | "bookings"
  | "enquiries"
  | "venues"
  | "ledger";

const NAV_ITEMS: Array<{ id: TabId; label: string; icon: typeof LayoutDashboard }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "calendar", label: "Booking Calendar", icon: Calendar },
  { id: "bookings", label: "Upcoming Events", icon: Users },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "venues", label: "Venues", icon: Building2 },
  { id: "ledger", label: "Payments & Ledger", icon: CreditCard },
];

export function AdminDashboardClient() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [bookings, setBookings] = useState<Booking[]>(initialDemo.bookings);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialDemo.enquiries);
  const [venueFilter, setVenueFilter] = useState("All");
  const [customerSearch, setCustomerSearch] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newCustomer, setNewCustomer] = useState("Lakshmi Narayanan (Sample)");
  const [newPhone, setNewPhone] = useState("+91 98422 00888");
  const [newVenue, setNewVenue] = useState("Main Marriage Hall");
  const [newEventType, setNewEventType] = useState("Marriage");
  const [newDate, setNewDate] = useState("2026-12-29");
  const [newGuests, setNewGuests] = useState(700);
  const [newTotal, setNewTotal] = useState(150000);
  const [newAdvance, setNewAdvance] = useState(50000);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.bookings)) setBookings(parsed.bookings);
        if (Array.isArray(parsed.enquiries)) setEnquiries(parsed.enquiries);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persist = (nextBookings: Booking[], nextEnquiries: Enquiry[]) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ bookings: nextBookings, enquiries: nextEnquiries })
      );
    } catch {
      // Ignore storage errors
    }
  };

  const resetDemo = () => {
    setBookings(initialDemo.bookings);
    setEnquiries(initialDemo.enquiries);
    setVenueFilter("All");
    setCustomerSearch("");
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleAddBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Booking = {
      id: `SM-DEMO-${100 + bookings.length + 1}`,
      customerName: newCustomer,
      phone: newPhone,
      venue: newVenue,
      eventType: newEventType,
      startDate: newDate,
      endDate: newDate,
      guestCount: Number(newGuests),
      status: "Confirmed",
      totalAmount: Number(newTotal),
      advancePaid: Number(newAdvance),
    };
    const next = [created, ...bookings];
    setBookings(next);
    persist(next, enquiries);
    setShowAddModal(false);
  };

  const updateEnquiryStatus = (id: string, status: string) => {
    const next = enquiries.map((enq) =>
      enq.id === id ? { ...enq, status } : enq
    );
    setEnquiries(next);
    persist(bookings, next);
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchVenue = venueFilter === "All" || b.venue === venueFilter;
      const q = customerSearch.trim().toLowerCase();
      const matchQuery =
        !q ||
        b.customerName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.phone.includes(q);
      return matchVenue && matchQuery;
    });
  }, [bookings, venueFilter, customerSearch]);

  const totals = useMemo(() => {
    const agreed = bookings.reduce((acc, b) => acc + b.totalAmount, 0);
    const advance = bookings.reduce((acc, b) => acc + b.advancePaid, 0);
    return { agreed, advance, pending: agreed - advance };
  }, [bookings]);

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-charcoal text-ivory shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r border-gold/25">
        <div className="p-5 border-b border-white/10">
          <p className="font-serif text-2xl font-semibold text-white">
            Shankar Mahal
          </p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light mt-0.5">
            Sparknexz Operations Demo
          </p>
        </div>

        <nav className="flex lg:flex-col gap-1 p-3 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2.5 rounded-sm px-3.5 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-maroon text-white"
                    : "text-ivory/80 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4 text-gold-light shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto p-4 border-t border-white/10 hidden lg:flex flex-col gap-2">
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-3 py-2 text-xs text-ivory/85 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-white/10 px-3 py-2 text-xs text-gold-light hover:bg-white/15"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-amber-700/35 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-950">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
            <span>
              <strong>Demo Mode — Sample Data:</strong> Simulated venue
              management concept by Sparknexz. Not connected to Shankar Mahal’s
              live operations.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 rounded-sm bg-maroon px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Sample Booking
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="lg:hidden inline-flex items-center gap-1 rounded-sm border border-amber-800/30 bg-white px-3 py-2 text-xs font-semibold"
            >
              Reset
            </button>
            <Link
              href="/"
              className="lg:hidden inline-flex items-center gap-1 rounded-sm border border-gold/40 bg-white px-3 py-2 text-xs font-semibold text-charcoal"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site
            </Link>
          </div>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="rounded-sm border border-gold/30 bg-white p-5">
                <p className="text-xs uppercase tracking-wider text-muted">
                  Sample Bookings
                </p>
                <p className="font-serif text-4xl font-semibold text-charcoal mt-1">
                  {bookings.length}
                </p>
              </div>
              <div className="rounded-sm border border-gold/30 bg-white p-5">
                <p className="text-xs uppercase tracking-wider text-muted">
                  Active Enquiries
                </p>
                <p className="font-serif text-4xl font-semibold text-maroon mt-1">
                  {enquiries.length}
                </p>
              </div>
              <div className="rounded-sm border border-gold/30 bg-white p-5">
                <p className="text-xs uppercase tracking-wider text-muted">
                  Sample Advance Collected
                </p>
                <p className="font-serif text-3xl font-semibold text-emerald-800 mt-1">
                  ₹{totals.advance.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-sm border border-gold/30 bg-white p-5">
                <p className="text-xs uppercase tracking-wider text-muted">
                  Sample Pending Balance
                </p>
                <p className="font-serif text-3xl font-semibold text-amber-800 mt-1">
                  ₹{totals.pending.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="rounded-sm border border-gold/30 bg-white p-6">
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                Recent Sample Bookings
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="border-b border-gold/25 text-xs uppercase tracking-wider text-muted">
                    <tr>
                      <th className="py-3 pr-4">ID</th>
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Venue</th>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/15">
                    {bookings.slice(0, 5).map((b) => (
                      <tr key={b.id}>
                        <td className="py-3 pr-4 font-mono text-xs">{b.id}</td>
                        <td className="py-3 pr-4 font-medium">
                          {b.customerName}
                        </td>
                        <td className="py-3 pr-4">{b.venue}</td>
                        <td className="py-3 pr-4">{b.startDate}</td>
                        <td className="py-3 pr-4">
                          <span className="rounded-sm bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "calendar" && (
          <div className="rounded-sm border border-gold/30 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                December 2026 Venue Schedule (Sample)
              </h2>
              <select
                value={venueFilter}
                onChange={(e) => setVenueFilter(e.target.value)}
                className="rounded-sm border border-gold/40 px-3 py-2 text-xs font-medium"
              >
                <option value="All">All Venues</option>
                <option value="Main Marriage Hall">Main Marriage Hall</option>
                <option value="Small A/C Hall">Small A/C Hall</option>
                <option value="Shankar Bhavan">Shankar Bhavan</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredBookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-sm border border-gold/30 bg-ivory/60 p-4 space-y-1"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                    {b.startDate} • {b.venue}
                  </p>
                  <p className="font-serif text-xl font-semibold text-charcoal">
                    {b.customerName}
                  </p>
                  <p className="text-xs text-muted">
                    {b.eventType} • {b.guestCount} Guests
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "bookings" && (
          <div className="rounded-sm border border-gold/30 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Upcoming Events &amp; Customers
              </h2>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search className="h-4 w-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    placeholder="Search customer or ID..."
                    className="rounded-sm border border-gold/40 pl-9 pr-3 py-2 text-xs"
                  />
                </div>
                <select
                  value={venueFilter}
                  onChange={(e) => setVenueFilter(e.target.value)}
                  className="rounded-sm border border-gold/40 px-3 py-2 text-xs"
                >
                  <option value="All">All Venues</option>
                  <option value="Main Marriage Hall">Main Marriage Hall</option>
                  <option value="Small A/C Hall">Small A/C Hall</option>
                  <option value="Shankar Bhavan">Shankar Bhavan</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="border-b border-gold/25 text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th className="py-3 pr-4">ID</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Venue</th>
                    <th className="py-3 pr-4">Event</th>
                    <th className="py-3 pr-4">Dates</th>
                    <th className="py-3 pr-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/15">
                  {filteredBookings.map((b) => (
                    <tr key={b.id}>
                      <td className="py-3 pr-4 font-mono text-xs">{b.id}</td>
                      <td className="py-3 pr-4 font-medium">{b.customerName}</td>
                      <td className="py-3 pr-4">{b.venue}</td>
                      <td className="py-3 pr-4">{b.eventType}</td>
                      <td className="py-3 pr-4">{b.startDate}</td>
                      <td className="py-3 pr-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedBooking(b)}
                          className="text-xs font-semibold text-maroon hover:underline"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "enquiries" && (
          <div className="rounded-sm border border-gold/30 bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Enquiry Management Queue (Sample)
            </h2>
            <div className="space-y-3">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-sm border border-gold/25 bg-ivory/50 p-4"
                >
                  <div>
                    <p className="font-semibold text-charcoal">
                      {enq.name}{" "}
                      <span className="font-mono text-xs text-muted">
                        ({enq.id})
                      </span>
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {enq.venue} • {enq.eventType} • {enq.preferredDate} •{" "}
                      {enq.guests} Guests
                    </p>
                    <p className="text-xs text-charcoal/80 mt-1">{enq.notes}</p>
                  </div>
                  <select
                    value={enq.status}
                    onChange={(e) =>
                      updateEnquiryStatus(enq.id, e.target.value)
                    }
                    className="rounded-sm border border-gold/40 bg-white px-3 py-2 text-xs font-semibold"
                  >
                    <option>New</option>
                    <option>Visit Scheduled</option>
                    <option>Quoted</option>
                    <option>Converted</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "venues" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {venues.map((v) => (
              <div
                key={v.slug}
                className="rounded-sm border border-gold/30 bg-white p-6 space-y-3"
              >
                <p className="text-xs uppercase tracking-wider text-gold font-semibold">
                  {v.subtitle}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-charcoal">
                  {v.name}
                </h2>
                <p className="text-sm font-medium text-maroon">
                  {v.seatingCapacity}
                </p>
                <p className="text-xs text-muted">{v.diningCapacity}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "ledger" && (
          <div className="rounded-sm border border-gold/30 bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              Advance Payment &amp; Pending Balance Ledger (Sample)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-gold/25 text-xs uppercase tracking-wider text-muted">
                  <tr>
                    <th className="py-3 pr-4">Booking</th>
                    <th className="py-3 pr-4">Venue</th>
                    <th className="py-3 pr-4">Agreed (Sample)</th>
                    <th className="py-3 pr-4">Advance Paid</th>
                    <th className="py-3 pr-4">Pending Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/15">
                  {bookings.map((b) => {
                    const balance = b.totalAmount - b.advancePaid;
                    return (
                      <tr key={b.id}>
                        <td className="py-3 pr-4 font-medium">
                          {b.customerName}
                        </td>
                        <td className="py-3 pr-4">{b.venue}</td>
                        <td className="py-3 pr-4">
                          ₹{b.totalAmount.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 pr-4 text-emerald-800 font-medium">
                          ₹{b.advancePaid.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 pr-4 text-amber-800 font-semibold">
                          ₹{balance.toLocaleString("en-IN")}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4">
          <div className="w-full max-w-md rounded-sm border border-gold/40 bg-white p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold">
                {selectedBooking.id}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Customer:</strong> {selectedBooking.customerName}
              </p>
              <p>
                <strong>Phone:</strong> {selectedBooking.phone}
              </p>
              <p>
                <strong>Venue:</strong> {selectedBooking.venue}
              </p>
              <p>
                <strong>Event:</strong> {selectedBooking.eventType} (
                {selectedBooking.guestCount} guests)
              </p>
              <p>
                <strong>Dates:</strong> {selectedBooking.startDate} to{" "}
                {selectedBooking.endDate}
              </p>
              <p>
                <strong>Advance / Total (Sample):</strong> ₹
                {selectedBooking.advancePaid.toLocaleString("en-IN")} / ₹
                {selectedBooking.totalAmount.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add Sample Booking Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4">
          <form
            onSubmit={handleAddBooking}
            className="w-full max-w-lg rounded-sm border border-gold/40 bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold">
                Add Sample Booking (Demo)
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Customer Name
                </label>
                <input
                  required
                  value={newCustomer}
                  onChange={(e) => setNewCustomer(e.target.value)}
                  placeholder="Customer Name"
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Phone Number
                </label>
                <input
                  required
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="Phone"
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Venue
                </label>
                <select
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                >
                  <option>Main Marriage Hall</option>
                  <option>Small A/C Hall</option>
                  <option>Shankar Bhavan</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Event Type
                </label>
                <input
                  value={newEventType}
                  onChange={(e) => setNewEventType(e.target.value)}
                  placeholder="Event Type"
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Event Date
                </label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Estimated Guests
                </label>
                <input
                  type="number"
                  value={newGuests}
                  onChange={(e) => setNewGuests(Number(e.target.value))}
                  placeholder="Guests"
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Sample Total (INR)
                </label>
                <input
                  type="number"
                  value={newTotal}
                  onChange={(e) => setNewTotal(Number(e.target.value))}
                  placeholder="Sample Total (INR)"
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Sample Advance Paid (INR)
                </label>
                <input
                  type="number"
                  value={newAdvance}
                  onChange={(e) => setNewAdvance(Number(e.target.value))}
                  placeholder="Sample Advance (INR)"
                  className="w-full rounded-sm border border-gold/40 px-3 py-2"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-sm bg-maroon py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark"
            >
              Save Sample Booking
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
