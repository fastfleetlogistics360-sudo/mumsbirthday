"use client";
import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };
function getTarget() {
  const now = new Date();
  const year = Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric" }).format(now));
  // Midnight at the start of December 26 in New Jersey (EST in December).
  return new Date(`${year}-12-26T00:00:00-05:00`);
}
function remaining(): Parts {
  const difference = Math.max(0, getTarget().getTime() - Date.now());
  return { days: Math.floor(difference / 86400000), hours: Math.floor(difference / 3600000) % 24, minutes: Math.floor(difference / 60000) % 60, seconds: Math.floor(difference / 1000) % 60 };
}
export default function Countdown() {
  const [time, setTime] = useState<Parts | null>(null);
  useEffect(() => { setTime(remaining()); const id = window.setInterval(() => setTime(remaining()), 1000); return () => clearInterval(id); }, []);
  return <section className="countdown" aria-label="Countdown to December 26, New Jersey time"><p>Until December 26 · New Jersey time</p><div>{(["days", "hours", "minutes", "seconds"] as const).map((unit) => <span key={unit}><strong>{String(time?.[unit] ?? 0).padStart(2, "0")}</strong><small>{unit}</small></span>)}</div></section>;
}
