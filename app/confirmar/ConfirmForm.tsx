"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ConfirmForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const fd = new FormData(e.currentTarget);

    const payload = {
      lado: String(fd.get("lado") || ""),
      parentesco: String(fd.get("parentesco") || ""),
      nombre: String(fd.get("nombre") || ""),
      telefono: String(fd.get("telefono") || ""),
      asistencia: String(fd.get("asistencia") || ""),
      alergia: String(fd.get("alergia") || ""),
      comentario: String(fd.get("comentario") || ""),
      website: String(fd.get("website") || ""), // honeypot
    };

    if (!payload.nombre.trim()) {
      setLoading(false);
      setError("El nombre es obligatorio.");
      return;
    }

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data?.error || "No se pudo enviar.");
        setLoading(false);
        return;
      }

      router.push("/gracias");
    } catch {
      setError("Error de conexión.");
      setLoading(false);
    }
  }

  return (
    <form className="mt-10 space-y-6" onSubmit={onSubmit}>
      {/* honeypot oculto */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <div>
        <label className="block font-bold mb-2">¿De qué lado vienes? (opcional)</label>
        <select name="lado" className="w-full border-2 border-black p-2 bg-[#f7edd1]">
          <option value="">—</option>
          <option value="Novia">Novia</option>
          <option value="Novio">Novio</option>
        </select>
      </div>

      <div>
        <label className="block font-bold mb-2">Parentesco (opcional)</label>
        <input
          name="parentesco"
          type="text"
          placeholder="Ej: primo, tía, compañero, amigo de la familia..."
          className="w-full border-2 border-black p-2 bg-[#f7edd1]"
        />
      </div>

      <div>
        <label className="block font-bold mb-2">
          Nombre <span className="text-red-700">*</span>
        </label>
        <input
          name="nombre"
          type="text"
          className="w-full border-2 border-black p-2 bg-[#f7edd1]"
        />
      </div>

      <div>
        <label className="block font-bold mb-2">Teléfono (opcional)</label>
        <input
          name="telefono"
          type="text"
          className="w-full border-2 border-black p-2 bg-[#f7edd1]"
        />
      </div>

      <div>
        <label className="block font-bold mb-2">¿Asistirás? (opcional)</label>
        <select name="asistencia" className="w-full border-2 border-black p-2 bg-[#f7edd1]">
          <option value="">—</option>
          <option value="Sí">Sí</option>
          <option value="No">No</option>
        </select>
      </div>

      <div>
        <label className="block font-bold mb-2">Alergias (opcional)</label>
        <input
          name="alergia"
          type="text"
          className="w-full border-2 border-black p-2 bg-[#f7edd1]"
        />
      </div>

      <div>
        <label className="block font-bold mb-2">Comentario (opcional)</label>
        <textarea
          name="comentario"
          rows={4}
          className="w-full border-2 border-black p-2 bg-[#f7edd1]"
        />
      </div>

      {error ? (
        <div className="border-2 border-black bg-[#f7edd1] p-3 text-red-700">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-black text-white py-3 uppercase tracking-widest hover:bg-gray-800 transition disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Enviar Confirmación"}
      </button>
    </form>
  );
}