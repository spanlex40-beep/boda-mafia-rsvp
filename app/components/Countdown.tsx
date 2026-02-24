"use client";

import { useEffect, useMemo, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function clamp(n: number) {
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

function getParts(diffMs: number): Parts {
  const totalSeconds = clamp(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return { days, hours, minutes, seconds };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown() {
  // Fecha objetivo: 18 Sept 2026 12:30 (hora local España). En JS usamos ISO con offset.
  // Septiembre en España suele ser CEST (+02:00). Si cambia, no pasa nada grave, el margen es mínimo.
  const target = useMemo(() => new Date("2026-09-18T12:30:00+02:00"), []);

  const [parts, setParts] = useState<Parts>(() => getParts(target.getTime() - Date.now()));

  useEffect(() => {
    const id = setInterval(() => {
      setParts(getParts(target.getTime() - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <section className="mt-10 border-y-2 border-black py-6">
      <p className="text-xs tracking-[0.35em] uppercase">Cuenta atrás</p>
      <div className="mt-4 grid grid-cols-4 gap-3 max-w-xl mx-auto">
        <TimeBox label="Días" value={String(parts.days)} />
        <TimeBox label="Horas" value={pad2(parts.hours)} />
        <TimeBox label="Min" value={pad2(parts.minutes)} />
        <TimeBox label="Seg" value={pad2(parts.seconds)} />
      </div>
    </section>
  );
}

function TimeBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-2 border-black bg-[#f7edd1] py-4">
      <div className="text-3xl font-bold tabular-nums">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-widest">{label}</div>
    </div>
  );
}