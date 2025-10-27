// EventDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatMoney = (n) => {
    if (n === 0) return "Free";
    if (n === undefined || n === null || n === "") return "-";
    const num = Number(n);
    if (Number.isNaN(num)) return String(n);
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "BDT" }).format(num);
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/events/${id}`);
        if (!res.ok) throw new Error("Failed to fetch event");
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!event) return <div>No event found</div>;

  const handleBookNow = () => {
    const base = `/payment/${event._id || event.id}`;
    navigate(base);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 mt-6 sm:mt-10">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          {event.status && (
            <span
              className={[
                "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold",
                event.status === "Published" && "bg-emerald-100 text-emerald-700",
                event.status === "Draft" && "bg-yellow-100 text-yellow-700",
                event.status === "Cancelled" && "bg-red-100 text-red-700",
              ].filter(Boolean).join(" ")}
            >
              {event.status}
            </span>
          )}
          {event.category && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-700">
              {event.category}
            </span>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{event.title}</h1>
        {event.subtitle && <p className="text-gray-600 mt-2">{event.subtitle}</p>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl shadow ring-1 ring-black/5">
            <img src={event.image} alt={event.title} className="w-full h-72 sm:h-96 object-cover" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-gray-500">Date</p>
              <p className="mt-1 text-base font-semibold">
                {(() => {
                  const v = event?.date;
                  if (!v) return "-";
                  const d = v instanceof Date ? v : new Date(v);
                  if (isNaN(d)) return "-";
                  // dateStyle keeps it clean; uses the viewer's locale/timezone
                  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(d);
                })()}
              </p>
            </div>

            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-gray-500">Time</p>
              <p className="mt-1 text-base font-semibold">{event.time || "-"}</p>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-gray-500">Location</p>
              <p className="mt-1 text-base font-semibold break-words">{event.location || "-"}</p>
            </div>
          </div>

          {event.description && (
            <div className="mt-6 rounded-2xl border bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold mb-2">About this event</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{event.description}</p>
            </div>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-6 rounded-2xl border bg-white p-5 shadow-md">
            <h3 className="text-lg font-semibold mb-4">Tickets</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">VIP</p>
                  {event.vipTickets !== undefined && (
                    <p className="text-xs text-gray-500">{event.vipTickets} available</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-base font-semibold">{formatMoney(event.vipPrice)}</p>
                </div>
              </div>

              <div className="h-px bg-gray-200" />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Regular</p>
                  {event.regularTickets !== undefined && (
                    <p className="text-xs text-gray-500">{event.regularTickets} available</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-base font-semibold">{formatMoney(event.regularPrice)}</p>
                </div>
              </div>
            </div>

            <button
              className="mt-5 w-full bg-[#128f8b] text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition"
              onClick={handleBookNow}
            >
              Book Now
            </button>

            <p className="mt-3 text-xs text-gray-500">All sales are final unless the event is cancelled.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EventDetails;
