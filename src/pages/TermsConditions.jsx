import { FaMapMarkerAlt } from "react-icons/fa";
import "../styles/InfoPages.css";

const SECTIONS = [
  {
    title: "1. Terms ko accept karna",
    body: (
      <p>
        ShopFinder (KnowYourArea) use karke, aap in Terms &amp; Conditions ko
        accept karte hain. Agar aap in terms se agree nahi karte, to
        please app use na karein.
      </p>
    ),
  },
  {
    title: "2. Account banane ke rules",
    body: (
      <ul>
        <li>Account banate waqt sahi aur sach jaankari deni zaroori hai (naam, email)</li>
        <li>Aapke account ki security (password) ki zimmedari aapki hai</li>
        <li>Ek email se sirf ek account allowed hai</li>
        <li>18 saal se kam umar ke users ko account nahi banana chahiye</li>
      </ul>
    ),
  },
  {
    title: "3. Shop listings — owner ki zimmedari",
    body: (
      <>
        <p>Agar aap shop owner ke roop mein shop list karte hain, to aap confirm karte hain ki:</p>
        <ul>
          <li>Shop ka naam, location, mobile number, aur photos <b>sahi aur real</b> hain</li>
          <li>Aap us shop ke actual owner ya authorized representative hain</li>
          <li>Shop ka "open/closed" status aap honestly update karenge</li>
          <li>Aap koi bhi fake, duplicate, ya misleading listing nahi banayenge</li>
        </ul>
        <p style={{ marginTop: 8 }}>
          Galat ya misleading shop listings ko bina notice ke remove kiya
          ja sakta hai.
        </p>
      </>
    ),
  },
  {
    title: "4. Prohibited use (mana hai)",
    body: (
      <p>
        Aap platform ka use kisi illegal activity, harassment, spam,
        fake reviews, ya doosron ke data ko galat tarike se collect karne
        ke liye nahi kar sakte. Aap koi bhi aisa content upload nahi
        karenge jo offensive, copyrighted (bina permission), ya kisi
        third-party ke rights ka ullanghan karta ho.
      </p>
    ),
  },
  {
    title: "5. Content ownership",
    body: (
      <p>
        Jo images/content aap upload karte hain (shop photos), uska
        ownership aapke paas rehta hai — lekin aap humein us content ko
        platform par dikhane ka limited right dete hain, taaki aapki
        shop customers ko dikh sake.
      </p>
    ),
  },
  {
    title: "6. Platform disclaimer",
    body: (
      <p>
        ShopFinder ek platform hai jo shop owners aur customers ko connect
        karta hai — hum khud koi shop nahi chalate. Shop ki information
        (timing, availability, quality of goods/services) ki accuracy ke
        liye owner responsible hai, hum guarantee nahi dete. Kisi bhi
        shop se transaction/interaction aapki apni responsibility par hai.
      </p>
    ),
  },
  {
    title: "7. Account suspension/termination",
    body: (
      <p>
        Agar koi user in terms ka ullanghan karta hai (fake listing,
        abuse, spam), to hum bina prior notice ke unka account suspend
        ya terminate kar sakte hain.
      </p>
    ),
  },
  {
    title: "8. Liability limitation",
    body: (
      <p>
        ShopFinder "as-is" basis par provide kiya jata hai. Hum kisi bhi
        indirect, incidental, ya consequential damages ke liye liable
        nahi honge jo platform ke use se arise hote hon.
      </p>
    ),
  },
  {
    title: "9. Terms mein changes",
    body: (
      <p>
        Hum in terms ko time-to-time update kar sakte hain. Major changes
        hone par is page ki "Last updated" date change ho jayegi. Platform
        ka use jaari rakhna updated terms ko accept karna maana jayega.
      </p>
    ),
  },
  {
    title: "10. Governing law",
    body: (
      <p>
        Ye terms India ke laws ke mutabik govern honge. Koi bhi dispute
        arise hone par, applicable Indian courts ki jurisdiction hogi.
      </p>
    ),
  },
];

export default function TermsConditions() {
  return (
    <div>
      <section className="info-hero" style={{ paddingBottom: 40 }}>
        <div className="orb orb2" />
        <div className="info-icon"><FaMapMarkerAlt /></div>
        <h1>Terms &amp; Conditions</h1>
        <p className="info-updated">Last updated: August 16, 2026</p>
      </section>

      <section className="info-body">
        <div className="info-intro">
          Ye Terms &amp; Conditions ShopFinder (KnowYourArea) platform ke
          use ko govern karte hain — chahe aap ek customer ho ya shop
          owner. Please carefully padhein.
        </div>

        {SECTIONS.map((s) => (
          <div key={s.title} className="policy-section">
            <h2>{s.title}</h2>
            {s.body}
          </div>
        ))}

        <div className="info-footnote">
          In terms ke baare mein koi sawal hai? Humein{" "}
          <a href="/contact">Contact page</a> se batayein.
        </div>
      </section>
    </div>
  );
}
