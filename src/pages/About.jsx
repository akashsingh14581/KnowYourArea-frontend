import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaBolt, FaShieldAlt, FaHeart } from "react-icons/fa";

const VALUES = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Hyperlocal by design",
    text: "Har shop jo humare platform pe hai, wo aapke aas-paas hi hai — kilometers door ka koi random result nahi.",
  },
  {
    icon: <FaBolt />,
    title: "Real-time status",
    text: "Shop khuli hai ya band, ye owner khud update karta hai — koi purana, galat data nahi.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Verified owners",
    text: "Har shop email-verified account se register hoti hai, taaki listings genuine rahein.",
  },
  {
    icon: <FaHeart />,
    title: "Local businesses first",
    text: "Bade platforms chhote dukaanon ko bhool jaate hain — hum unhe discoverable banane ke liye bane hain.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#0b0a14] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-16 text-center">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/30 blur-[100px]" />
        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl">
            <FaMapMarkerAlt />
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "'Sora', sans-serif" }}>
            Aapke area ki har dukaan, ek jagah
          </h1>
          <p className="text-lg leading-relaxed text-white/60">
            ShopFinder ek simple sawal solve karta hai: "abhi kaunsi dukaan khuli hai?"
            Hum local shops ko map par laate hain, real-time status ke saath —
            taaki aap bina dhakke khaaye sahi jagah pahunch sakein.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-3xl px-6 pb-16">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <h2 className="mb-3 text-xl font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
            Kyun bana ye platform?
          </h2>
          <p className="leading-relaxed text-white/70">
            Har mohalle mein achhi dukaanein hoti hain — lekin unhe dhoondna
            aksar mushkil hota hai, khaaskar naye area mein ya raat ke waqt jab
            pata nahi chalta konsi shop khuli hai. ShopFinder shop owners ko
            apni dukaan register karne deta hai, apna live status (open/closed)
            batane deta hai, aur customers ko unhe map par instantly dhoondne
            deta hai — bina kisi bicholiye ke.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-4xl px-6 pb-24">
        <h2 className="mb-8 text-center text-2xl font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
          Hum kya believe karte hain
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-500/40"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400">
                {v.icon}
              </div>
              <h3 className="mb-1.5 font-semibold">{v.title}</h3>
              <p className="text-sm leading-relaxed text-white/60">{v.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/map"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium transition hover:bg-indigo-500"
          >
            Apne aas-paas dukaanein dekho
          </Link>
        </div>
      </section>
    </div>
  );
}