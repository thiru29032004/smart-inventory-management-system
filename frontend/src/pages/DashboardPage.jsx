import { useEffect, useState } from "react";
import { ServerCog } from "lucide-react";
import api from "../services/api.js";
import EmptyState from "../components/EmptyState.jsx";

/**
 * Metric blocks, charts, and tables are built out in Phase 6 once the
 * dashboard endpoints exist. For now this page makes a real request so
 * the connection to the backend can be verified end-to-end, and shows
 * an honest status instead of placeholder numbers.
 */
export default function DashboardPage() {
  const [status, setStatus] = useState("loading"); // loading | ok | unavailable

  useEffect(() => {
    let cancelled = false;
    api
      .get("/dashboard/summary")
      .then(() => !cancelled && setStatus("ok"))
      .catch(() => !cancelled && setStatus("unavailable"));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      {status === "unavailable" && (
        <EmptyState
          icon={ServerCog}
          title="Dashboard data isn't wired up yet"
          description="This page is scaffolded and calling /api/dashboard/summary, but that endpoint and the metric widgets ship in a later phase. Nothing here is hardcoded."
        />
      )}
      {status === "loading" && (
        <p className="caption">Checking connection to the backend...</p>
      )}
      {status === "ok" && (
        <p className="caption">
          Connected to the backend. Dashboard widgets ship in Phase 6.
        </p>
      )}
    </div>
  );
}
