import Countdown from "./components/Countdown";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4e7c5] text-black font-serif">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        {/* CABECERA */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide border-b-2 border-black pb-4">
          EL DIARIO DE LA FAMILIA
        </h1>

        <p className="mt-3 italic text-base md:text-lg">
          Noticias que no se pueden rechazar.
        </p>

        <div className="mt-8">
          <Countdown />
        </div>

        {/* TITULAR */}
        <h2 className="mt-10 text-3xl md:text-4xl font-extrabold tracking-wide">
          ¡DOS FAMILIAS SE UNEN!
        </h2>

        {/* PORTADA */}
        <div className="mt-8 border-2 border-black bg-[#f7edd1] p-4">
          <div className="mx-auto max-w-[520px]">
            <div className="relative w-full aspect-[3/4] border-2 border-black overflow-hidden bg-[#f4e7c5]">
              <Image
                src="/public/img/portada.png"
                alt="Portada"
                fill
                className="object-cover object-center"
                priority
              />
            </div>

            <p className="mt-4 italic text-lg md:text-xl font-semibold leading-snug">
              Rumores en las calles apuntan a su unión
              <br />
              que nadie se atreve a ignorar.
            </p>
          </div>
        </div>

        <h3 className="mt-6 text-2xl md:text-3xl tracking-widest font-semibold">
          AINHOA & JOSE
        </h3>

        {/* CEREMONIA */}
        <section className="mt-10 border-t-2 border-b-2 border-black py-6">
          <p className="text-2xl md:text-3xl font-extrabold tracking-wide">
            LA CEREMONIA
          </p>

          <p className="mt-2 text-lg md:text-xl font-semibold">
            Viernes 18 de septiembre de 2026
          </p>

          <p className="mt-1 text-base md:text-lg">
            A las <span className="font-semibold">12:30</span>, Casa de la Cultura, Estepona
          </p>

          <a
            className="inline-block mt-4 underline font-extrabold text-base md:text-lg"
            href="https://www.google.com/maps/place/Casa+de+las+Tejerinas/@36.4257624,-5.1454717,19.47z/data=!4m14!1m7!3m6!1s0xd0cd6a70734cecb:0xa9ff4c647e8e5ce6!2sCentro+Cultural+Padre+Manuel!8m2!3d36.4291316!4d-5.1509878!16s%2Fg%2F11bxc5119f!3m5!1s0xd0cd6a7076d2753:0x43168480c24af5d6!8m2!3d36.4259461!4d-5.1454399!16s%2Fg%2F11c525_1hq?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noreferrer"
          >
            Abrir ceremonia en Google Maps
          </a>
        </section>

        {/* CONVITE */}
        <section className="mt-6 border-t-2 border-b-2 border-black py-6">
          <p className="text-2xl md:text-3xl font-extrabold tracking-wide">
            EL CONVITE
          </p>

          <p className="mt-2 text-lg md:text-xl font-semibold">
            Avenida San Lorenzo, 32, 29680 Estepona
          </p>

          <p className="mt-1 text-base md:text-lg">
            A las <span className="font-semibold">14:30</span>
          </p>

          <a
            className="inline-block mt-4 underline font-extrabold text-base md:text-lg"
            href="https://www.google.com/maps/place/La+Mafia+se+sienta+a+la+mesa/@36.424137,-5.1484289,19.47z/data=!4m14!1m7!3m6!1s0xd0cd6a70734cecb:0xa9ff4c647e8e5ce6!2sCentro+Cultural+Padre+Manuel!8m2!3d36.4291316!4d-5.1509878!16s%2Fg%2F11bxc5119f!3m5!1s0xd0cd750b82fc7cf:0xf546f5977339043a!8m2!3d36.4241341!4d-5.1481747!16s%2Fg%2F11w1qt5rnj?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noreferrer"
          >
            Abrir convite en Google Maps
          </a>
        </section>

        {/* VESTIMENTA */}
        <div className="mt-8">
          <p className="text-lg md:text-xl font-extrabold tracking-wide">
            CÓDIGO DE VESTIMENTA:
          </p>
          <p className="mt-1 text-base md:text-lg italic">
            Elegante, con clase
          </p>
        </div>

        {/* CTA */}
        <Link href="/confirmar">
          <button className="mt-10 bg-black text-white px-8 py-3 uppercase tracking-widest font-semibold hover:bg-gray-800 transition">
            Confirmar asistencia
          </button>
        </Link>

        <p className="mt-10 italic text-base md:text-lg">
          Unidos por amor, respeto y honor.
        </p>
      </div>
    </main>
  );
}