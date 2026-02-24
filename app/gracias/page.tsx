import Link from "next/link";

export default function Gracias() {
  return (
    <main className="min-h-screen bg-[#f4e7c5] text-black font-serif">
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold border-b-4 border-black pb-4">
          La familia ha recibido tu respuesta.
        </h1>

        <p className="mt-6 italic">
          Gracias. Ignorar esta invitación no era una opción.
        </p>

        <Link href="/">
          <button className="mt-10 bg-black text-white px-6 py-3 uppercase tracking-widest hover:bg-gray-800 transition">
            Volver al diario
          </button>
        </Link>
      </div>
    </main>
  );
}