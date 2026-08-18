import { FaMapMarkerAlt } from "react-icons/fa";
import "../styles/InfoPages.css";

const SECTIONS = [
  {
    title: "1. Hum kya data collect karte hain",
    body: (
      <>
        <p>Jab aap ShopFinder use karte hain, hum ye data collect kar sakte hain:</p>
        <ul>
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
      <ul>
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
        <ul>
          <li><b>Cloudinary</b> — shop images store aur deliver karne ke liye</li>
          <li><b>MongoDB Atlas</b> — hamara database, jahan aapka data securely store hota hai</li>
          <li><b>Google Sign-In</b> — agar aap Google se login karte hain</li>
          <li><b>Resend</b> — verification aur password-reset emails bhejne ke liye</li>
        </ul>
        <p style={{ marginTop: 8 }}>Ye sab services apni khud ki privacy policies follow karti hain.</p>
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
      <ul>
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
    <div>
      <section className="info-hero" style={{ paddingBottom: 40 }}>
        <div className="orb orb1" />
        <div className="info-icon"><FaMapMarkerAlt /></div>
        <h1>Privacy Policy</h1>
        <p className="info-updated">Last updated: August 16, 2026</p>
      </section>

      <section className="info-body">
        <div className="info-intro">
          Aapki privacy hamare liye zaroori hai. Ye policy batati hai ki
          ShopFinder (KnowYourArea) aapka data kaise collect, use, aur protect
          karta hai.
        </div>

        {SECTIONS.map((s) => (
          <div key={s.title} className="policy-section">
            <h2>{s.title}</h2>
            {s.body}
          </div>
        ))}

        <div className="info-footnote">
          Koi sawal hai is policy ke baare mein? Humein{" "}
          <a href="/contact">Contact page</a> se batayein.
        </div>
      </section>
    </div>
  );
}
