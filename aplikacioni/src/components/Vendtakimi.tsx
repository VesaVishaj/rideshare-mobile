"use client";

import { useState } from "react";

type LocationState = "idle" | "loading" | "success" | "denied" | "timeout" | "unavailable";

const locationMessages: Record<LocationState, string> = {
  idle: "",
  loading: "Po kërkojmë vendndodhjen…",
  success: "Vendndodhja u lexua me sukses.",
  denied: "Leximi i vendndodhjes u refuzua. Mund ta shkruash vendtakimin.",
  timeout: "Leximi i vendndodhjes zgjati shumë. Mund ta shkruash vendtakimin.",
  unavailable: "Vendndodhja nuk mbështetet këtu. Mund ta shkruash vendtakimin.",
};

export default function Vendtakimi({ initial = "Biblioteka" }: { initial?: string }) {
  const [value, setValue] = useState(initial);
  const [confirmed, setConfirmed] = useState(initial);
  const [error, setError] = useState("");
  const [locationState, setLocationState] = useState<LocationState>("idle");
  const [accuracy, setAccuracy] = useState<number | null>(null);

  function confirmMeeting() {
    const meeting = value.trim();
    if (!meeting) {
      setError("Shkruaj vendtakimin para se ta konfirmosh.");
      return;
    }
    setConfirmed(meeting);
    setError("");
  }

  function locateMe() {
    setAccuracy(null);
    if (!navigator.geolocation) {
      setLocationState("unavailable");
      return;
    }
    setLocationState("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setAccuracy(Math.round(position.coords.accuracy));
        setLocationState("success");
      },
      (positionError) => {
        setLocationState(positionError.code === positionError.PERMISSION_DENIED
          ? "denied"
          : positionError.code === positionError.TIMEOUT ? "timeout" : "unavailable");
      },
      { timeout: 10000, enableHighAccuracy: false },
    );
  }

  return (
    <section aria-labelledby="meeting-heading" className="trip-card">
      <h2 id="meeting-heading">Vendtakimi</h2>
      <label htmlFor="meeting-input">Shkruaj vendtakimin</label>
      <input
        id="meeting-input"
        data-testid="meeting-input"
        value={value}
        onChange={(event) => { setValue(event.target.value); setError(""); }}
      />
      <div>
        <button className="action" data-testid="confirm-meeting" type="button" onClick={confirmMeeting}>Konfirmo</button>{" "}
        <button className="action" data-testid="locate-me" type="button" onClick={locateMe}>Përdor vendndodhjen time</button>
      </div>
      <p data-testid="confirmed-meeting">{confirmed}</p>
      <p data-testid="meeting-error" role="alert">{error}</p>
      <p data-testid="location-status" data-state={locationState} role="status">{locationMessages[locationState]}</p>
      <p data-testid="location-accuracy">{accuracy === null ? "" : `${accuracy} m`}</p>
    </section>
  );
}
