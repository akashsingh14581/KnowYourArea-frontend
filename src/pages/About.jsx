import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaBolt, FaShieldAlt, FaHeart } from "react-icons/fa";
import "../styles/InfoPages.css";

const VALUES = [
  {
    icon: <FaMapMarkerAlt />,
    iconClass: "fi-b",
    title: "Hyperlocal by design",
    text: "Har shop jo humare platform pe hai, wo aapke aas-paas hi hai — kilometers door ka koi random result nahi.",
  },
  {
    icon: <FaBolt />,
    iconClass: "fi-a",
    title: "Real-time status",
    text: "Shop khuli hai ya band, ye owner khud update karta hai — koi purana, galat data nahi.",
  },
  {
    icon: <FaShieldAlt />,
    iconClass: "fi-g",
    title: "Verified owners",
    text: "Har shop email-verified account se register hoti hai, taaki listings genuine rahein.",
  },
  {
    icon: <FaHeart />,
    iconClass: "fi-b",
    title: "Local businesses first",
    text: "Bade platforms chhote dukaanon ko bhool jaate hain — hum unhe discoverable banane ke liye bane hain.",
  },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="info-hero">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="info-icon"><FaMapMarkerAlt /></div>
        <h1>Aapke area ki har dukaan, ek jagah</h1>
        <p>
          ShopFinder ek simple sawal solve karta hai: "abhi kaunsi dukaan khuli hai?"
          Hum local shops ko map par laate hain, real-time status ke saath —
          taaki aap bina dhakke khaaye sahi jagah pahunch sakein.
        </p>
      </section>

      {/* Story */}
      <section className="info-body" style={{ paddingBottom: 8 }}>
        <div className="info-card">
          <h2>Kyun bana ye platform?</h2>
          <p>
            Har mohalle mein achhi dukaanein hoti hain — lekin unhe dhoondna
            aksar mushkil hota hai, khaaskar naye area mein ya raat ke waqt
            jab pata nahi chalta konsi shop khuli hai. ShopFinder shop owners
            ko apni dukaan register karne deta hai, apna live status
            (open/closed) batane deta hai, aur customers ko unhe map par
            instantly dhoondne deta hai — bina kisi bicholiye ke.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="info-body">
        <h2 className="info-values-title">Hum kya believe karte hain</h2>
        <div className="info-values-grid">
          {VALUES.map((v) => (
            <div key={v.title} className="feat-card">
              <div className={`feat-icon ${v.iconClass}`}>{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>

        <div className="info-cta">
          <Link to="/map" className="btn-primary">
            Apne aas-paas dukaanein dekho
          </Link>
        </div>
      </section>
    </div>
  );
}
