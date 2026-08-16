import { FaMapMarkerAlt } from "react-icons/fa";

const SECTIONS = [
  {
    title: "1. Hum kya data collect karte hain",
    body: (
      <>
        <p>Jab aap ShopFinder use karte hain, hum ye data collect kar sakte hain:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><b>Account info:</b> naam, email address, password (encrypted form mein store hota hai).</li>
          <li><b>Location data:</b> jab aap "Meri Location Use Karo" pe click karte hain, tabhi aapki location temporarily use hoti hai aas-paas ki shops dikhane ke liye.</li>
          <li><b>Shop data:</b> agar aap shop owner hain, to shop ka naam, category, mobile number, aur photos jo aap upload karte hain.</li>
          <li><b>Usage data:</b> app kaise use ho raha hai, iska basic technical data (jaise browser type, device info) — sirf app ko behtar banane ke liye.</li>
        </ul>
      </>
    ),
  },
  {
    title: "2. Hum aapka data kaise use karte hain",
    body: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>Aapke area ki shops dikhane ke liye</li>
        <li>Aapke account ko secure aur verified rakhne ke liye (email verification, password reset)</li>
        <li>Followed shops ke updates bhejne ke liye (agar aapne follow kiya ho)</li>
        <li>App ko improve karne aur bugs fix karne ke liye</li>
      </ul>
    ),
  },
  {
    title: "3. Location data",
    body: (
      <p>
        Aapki location sirf tabhi use hoti hai jab aap ise explicitly allow
        karte hain (browser permission ke through). Ye data hum permanently
        store nahi karte — sirf aapke current session ke liye nearby shops
        dhoondhne ke liye use hota hai.
      </p>
    ),
  },
  {
    title: "4. Third-party services",
    body: (
      <>
        <p>Hum kuch trusted third-party services use karte hain app chalane ke liye:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><b>Cloudinary</b> — shop images store aur deliver karne ke liye</li>
          <li><b>MongoDB Atlas</b> — hamara database, jahan aapka data securely store hota hai</li>
          <li><b>Google Sign-In</b> — agar aap Google se login karte hain</li>
          <li><b>Resend</b> — verification aur password-reset emails bhejne ke liye</li>
        </ul>
        <p className="mt-2">Ye sab services apni khud ki privacy policies follow karti hain.</p>
      </>
    ),
  },
  {
    title: "5. Data security",
    body: (
      <p>
        Aapka password hamesha encrypted (hashed) form mein store hota hai —
        koi bhi, hum khud bhi, aapka asli password nahi dekh sakte. Login
        sessions secure, httpOnly cookies se protected hain.
      </p>
    ),
  },
  {
    title: "6. Aapke rights",
    body: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>Aap apna account data kabhi bhi dekh ya update kar sakte hain</li>
        <li>Aap apni listed shop ko kabhi bhi remove karwa sakte hain</li>
        <li>Aap apna account delete karne ki request kar sakte hain — Contact page se humse sampark karo</li>
      </ul>
    ),
  },
  {
    title: "7. Children's privacy",
    body: (
      <p>
        ShopFinder 18 saal se kam umar ke bacchon ke liye nahi banaya gaya
        hai. Hum jaan-boojh kar minors ka data collect nahi karte.
      </p>
    ),
  },
  {
    title: "8. Policy mein changes",
    body: (
      <p>
        Hum is policy ko time-to-time update kar sakte hain. Koi bhi major
        change hone par is page ki "Last updated" date change ho jayegi.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0b0a14] text-white">
      <section className="relative overflow-hidden px-6 pt-16 pb-10 text-center">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/25 blur-[100px]" />
        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl">
            <FaMapMarkerAlt />
          </div>
          <h1 className="mb-2 text-3xl font-bold md:text-4xl" style={{ fontFamily: "'Sora', sans-serif" }}>
            Privacy Policy
          </h1>
          <p className="text-sm text-white/50">Last updated: August 16, 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-white/70">
          Aapki privacy hamare liye zaroori hai. Ye policy batati hai ki
          ShopFinder (KnowYourArea) aapka data kaise collect, use, aur protect
          karta hai.
        </div>

        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="mb-2.5 text-lg font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>
                {s.title}
              </h2>
              <div className="leading-relaxed text-white/65">{s.body}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-500/20 bg-indigo-600/10 p-6 text-sm text-white/70">
          Koi sawal hai is policy ke baare mein? Humein{" "}
          <a href="/contact" className="text-indigo-400 underline underline-offset-2">
            Contact page
          </a>{" "}
          se batayein.
        </div>
      </section>
    </div>
  );
}