import { FaMapMarkerAlt, FaEnvelope, FaWhatsapp, FaClock } from "react-icons/fa";
import "../styles/InfoPages.css";

export default function Contact() {
  return (
    <div>
      <section className="info-hero">
        <div className="orb orb1" />
        <div className="orb orb3" />
        <div className="info-icon"><FaMapMarkerAlt /></div>
        <h1>Humse baat karo</h1>
        <p>
          Koi sawal, suggestion, ya shop-listing se related issue hai?
          Neeche diye gaye tareeke se humse seedha sampark karo.
        </p>
      </section>

      <section className="info-body">
        <div className="contact-grid">
          <a href="mailto:support@shopfinder.app" className="contact-card">
            <div className="info-card">
              <div className="feat-icon fi-b"><FaEnvelope /></div>
              <h2 style={{ marginBottom: 4 }}>Email karo</h2>
              <p>support@shopfinder.app</p>
              <p className="hint">Click karke mail app kholo →</p>
            </div>
          </a>

          <a
            href="https://wa.me/910000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="info-card">
              <div className="feat-icon fi-g"><FaWhatsapp /></div>
              <h2 style={{ marginBottom: 4 }}>WhatsApp</h2>
              <p>+91 00000 00000</p>
              <p className="hint">Chat shuru karo →</p>
            </div>
          </a>
        </div>

        <div className="info-card">
          <div className="feat-icon fi-a"><FaClock /></div>
          <h2>Response time</h2>
          <p>
            Hum aam taur pe 24-48 ghanton ke andar reply karte hain. Shop
            listing issues ke liye email mein apni shop ka naam zaroor
            mention karo, taaki jaldi help mil sake.
          </p>
        </div>
      </section>
    </div>
  );
}
