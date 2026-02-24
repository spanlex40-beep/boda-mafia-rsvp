import ConfirmForm from "./ConfirmForm";

export default function Confirmar() {
  return (
    <main className="min-h-screen bg-[#f4e7c5] text-black font-serif">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-center border-b-4 border-black pb-4">
          Confirmación de Asistencia
        </h1>

        <ConfirmForm />
      </div>
    </main>
  );
}