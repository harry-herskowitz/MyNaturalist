import { useEffect, useState } from "react";
import { getNearbyObservations, getUserObservations } from "./api.js";

const IDLE = { status: "idle", data: [], error: null };

// request: { kind: "nearby", lat, lng, radius, ...filters }
//        | { kind: "user", username, ...filters }
//        | null (nothing to load)
// Returns { status: "idle" | "loading" | "done" | "error", data, error }.
export function useObservations(request) {
  const [state, setState] = useState(IDLE);
  const key = request ? JSON.stringify(request) : null;

  useEffect(() => {
    if (!key) {
      setState(IDLE);
      return;
    }

    const req = JSON.parse(key);
    const controller = new AbortController();
    setState({ status: "loading", data: [], error: null });

    const run =
      req.kind === "user"
        ? getUserObservations(req, controller.signal)
        : getNearbyObservations(req, controller.signal);

    run
      .then((data) => setState({ status: "done", data, error: null }))
      .catch((err) => {
        if (err.name === "AbortError") return; // superseded by a newer request
        setState({ status: "error", data: [], error: err.message });
      });

    // Changing a filter cancels the in-flight request so a slow old one can't overwrite a new one
    return () => controller.abort();
  }, [key]);

  return state;
}
