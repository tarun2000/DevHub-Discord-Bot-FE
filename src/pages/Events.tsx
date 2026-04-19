import { useEffect, useState } from "react";
import EventLog from "../components/EventLog";
import { fetchEvents, EventRecord } from "../services/api";

function Events() {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    async function load() {
      try {
        setEvents(await fetchEvents());
      } catch (err) {
        setError("Unable to load event history.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-3xl border border-border/70 p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Events</p>
        <h2 className="mt-2 text-3xl font-semibold">Activity log</h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Browse the full event history and filter by type or user to understand contribution trends.
        </p>
      </div>
      <EventLog events={events} loading={loading} error={error} />
    </div>
  );
}

export default Events;
