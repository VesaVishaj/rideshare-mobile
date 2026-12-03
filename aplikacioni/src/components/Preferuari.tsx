"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "rideshare-preferuara-v1";

function readSavedIds(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function Preferuari({ tripId }: { tripId: string }) {
  const [saved, setSaved] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const savingRef = useRef(false);
  const retryValue = useRef<boolean | null>(null);

  useEffect(() => {
    setSaved(readSavedIds().includes(tripId));
  }, [tripId]);

  async function persistFavorite(nextSaved: boolean) {
    if (savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setError("");
    setMessage("Po ruhet udhëtimi…");
    const previousSaved = saved ?? false;
    setSaved(nextSaved);

    try {
      const response = await fetch("/api/preferuara", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tripId, saved: nextSaved }),
      });
      if (!response.ok) throw new Error("Ruajtja dështoi.");

      const ids = new Set(readSavedIds());
      if (nextSaved) ids.add(tripId);
      else ids.delete(tripId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
      retryValue.current = null;
      setMessage(nextSaved ? "U ruajt te të preferuarat." : "U hoq nga të preferuarat.");
    } catch {
      setSaved(previousSaved);
      retryValue.current = nextSaved;
      setMessage("");
      setError("Nuk u ruajt udhëtimi. Provo përsëri.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  function handleClick() {
    if (savingRef.current || saved === null) return;
    const nextSaved = retryValue.current ?? !saved;
    void persistFavorite(nextSaved);
  }

  const label = saved === null
    ? "Po ngarkohen të preferuarat…"
    : saving
      ? "Po ruhet…"
      : error
        ? "Provo përsëri"
        : saved ? "Ruajtur te të preferuarat" : "Ruaj udhëtimin te të preferuarat";

  return (
    <div>
      <button
        className="action"
        type="button"
        onClick={handleClick}
        disabled={saved === null || saving}
        aria-pressed={saved === true}
      >
        {label}
      </button>
      <p role={error ? "alert" : "status"} aria-live="polite">{error || message}</p>
    </div>
  );
}
