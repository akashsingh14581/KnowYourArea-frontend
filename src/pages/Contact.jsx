import { FaMapMarkerAlt, FaEnvelope, FaWhatsapp, FaClock } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#0b0a14] text-white">
      <section className="relative overflow-hidden px-6 pt-20 pb-16 text-center">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/30 blur-[100px]" />
        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl">
            <FaMapMarkerAlt />
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "'Sora', sans-serif" }}>
            Humse baat karo
          </h1>
          <p className="text-lg leading-relaxed text-white/60">
            Koi sawal, suggestion, ya shop-listing se related issue hai?
            Neeche diye gaye tareeke se humse seedha sampark karo.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="grid gap-5 sm:grid-cols-2">
          <a
            href="mailto:support@shopfinder.app"
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-500/40"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
              <FaEnvelope />
            </div>
            <h3 className="mb-1.5 font-semibold">Email karo</h3>
            <p className="text-sm text-white/60">support@shopfinder.app</p>
            <p className="mt-2 text-xs text-white/40 group-hover:text-indigo-400">
              Click karke mail app kholo →
            </p>
          </a>

          <a
            href="https://wa.me/910000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-500/40"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
              <FaWhatsapp />
            </div>
            <h3 className="mb-1.5 font-semibold">WhatsApp</h3>
            <p className="text-sm text-white/60">+91 00000 00000</p>
            <p className="mt-2 text-xs text-white/40 group-hover:text-indigo-400">
              Chat shuru karo →
            </p>
          </a>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
            <FaClock />
          </div>
          <h3 className="mb-1.5 font-semibold">Response time</h3>
          <p className="text-sm leading-relaxed text-white/60">
            Hum aam taur pe 24-48 ghanton ke andar reply karte hain. Shop
            listing issues ke liye email mein apni shop ka naam zaroor
            mention karo, taaki jaldi help mil sake.
          </p>
        </div>
      </section>
    </div>
  );
}