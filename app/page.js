"use client";

import { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "22666276532";
const COMPANY = {
  name: "PhoneFix Pro 226",
  city: "Ouagadougou, Burkina Faso",
  slogan: "Votre téléphone réparé vite, près de chez vous",
  hours: "Ouvert 7j/7, de 8h à 21h"
};

const services = [
  {
    id: "iphone",
    icon: "📱",
    title: "Réparation iPhone",
    short: "Écran, batterie, connecteur de charge",
    price: 7500,
    time: "30 à 60 minutes",
    details:
      "Remplacement d'écran, batterie, caméra, haut-parleur, connecteur de charge et diagnostic complet pour iPhone 6 à iPhone 15."
  },
  {
    id: "android",
    icon: "🤖",
    title: "Réparation Android",
    short: "Samsung, Tecno, Infinix, Xiaomi, Itel",
    price: 5000,
    time: "30 à 90 minutes",
    details:
      "Écran cassé, batterie faible, problème de charge, logiciel bloqué, caméra et déblocage pour toutes les marques Android."
  },
  {
    id: "diagnostic",
    icon: "🔎",
    title: "Diagnostic complet",
    short: "On trouve la panne avant de réparer",
    price: 1000,
    time: "15 minutes",
    details:
      "Test de l'écran, de la batterie, de la charge, du réseau, du son et de la carte mère. Le diagnostic est offert si vous réparez chez nous."
  },
  {
    id: "reparateur",
    icon: "👨‍🔧",
    title: "Trouver un réparateur",
    short: "Des professionnels vérifiés près de vous",
    price: 0,
    time: "Immédiat",
    details:
      "PhoneFix Pro 226 connecte les clients avec des réparateurs de confiance à Ouagadougou, Bobo-Dioulasso et dans tout le Burkina Faso."
  },
  {
    id: "reservation",
    icon: "📅",
    title: "Réservation en ligne",
    short: "Préparez votre demande en 1 minute",
    price: 0,
    time: "1 minute",
    details:
      "Remplissez le formulaire, choisissez votre service et envoyez votre demande directement sur WhatsApp. Réponse rapide."
  },
  {
    id: "accessoires",
    icon: "🎧",
    title: "Accessoires",
    short: "Coques, chargeurs, écouteurs, protections",
    price: 1000,
    time: "En boutique",
    details:
      "Coques, chargeurs rapides, câbles, écouteurs, cartes mémoire et verres trempés compatibles avec votre téléphone."
  }
];

const repairers = [
  {
    id: 1,
    name: "Atelier Central PhoneFix",
    area: "Centre-ville, Ouagadougou",
    specialty: "iPhone et Samsung",
    rating: 4.9,
    reviews: 128,
    verified: true
  },
  {
    id: 2,
    name: "Pro Réparation Mobile",
    area: "Tanghin, Ouagadougou",
    specialty: "Tecno et Infinix",
    rating: 4.8,
    reviews: 96,
    verified: true
  },
  {
    id: 3,
    name: "Expert Écran et Batterie",
    area: "Pissy, Ouagadougou",
    specialty: "Écrans et batteries",
    rating: 4.7,
    reviews: 74,
    verified: true
  },
  {
    id: 4,
    name: "Phone Service Bobo",
    area: "Bobo-Dioulasso",
    specialty: "Toutes marques",
    rating: 4.8,
    reviews: 61,
    verified: false
  }
];

const accessories = [
  { id: 1, icon: "📱", name: "Coque de protection", price: 1500 },
  { id: 2, icon: "🔌", name: "Chargeur rapide", price: 2500 },
  { id: 3, icon: "🎧", name: "Écouteurs", price: 2000 },
  { id: 4, icon: "🛡️", name: "Verre trempé", price: 1000 },
  { id: 5, icon: "🔋", name: "Batterie externe", price: 6000 },
  { id: 6, icon: "💾", name: "Carte mémoire 64 Go", price: 4500 }
];

const testimonials = [
  {
    name: "Aminata, Ouagadougou",
    text: "Mon écran iPhone a été changé en moins d'une heure. Travail propre et prix annoncé dès le départ.",
    stars: "★★★★★"
  },
  {
    name: "Ibrahim, Tanghin",
    text: "J'ai réservé sur WhatsApp, je suis arrivé et le réparateur m'attendait. Très professionnel.",
    stars: "★★★★★"
  },
  {
    name: "Fatou, Pissy",
    text: "Batterie Tecno changée, mon téléphone tient maintenant toute la journée. Je recommande.",
    stars: "★★★★★"
  }
];

const faqs = [
  {
    question: "Combien de temps prend une réparation ?",
    answer: "La plupart des écrans et batteries sont réparés en 30 à 90 minutes selon le modèle."
  },
  {
    question: "Est-ce que le diagnostic est payant ?",
    answer: "Le diagnostic coûte 1 000 FCFA, mais il est offert si vous faites la réparation chez nous."
  },
  {
    question: "Comment payer ?",
    answer: "Vous pouvez payer en espèces, par Orange Money ou par Moov Money après la réparation."
  },
  {
    question: "Y a-t-il une garantie ?",
    answer: "Oui, les pièces remplacées sont garanties selon le service choisi. Demandez la durée avant la réparation."
  }
];

const countries = [
  "🇧🇫 Burkina Faso",
  "🇨🇮 Côte d'Ivoire",
  "🇲🇱 Mali",
  "🇸🇳 Sénégal",
  "🇳🇪 Niger",
  "🇫🇷 France",
  "🇧🇪 Belgique",
  "🌍 Bientôt 15 pays"
];

function formatPrice(price) {
  if (price === 0) return "Gratuit";
  return "Dès " + price.toLocaleString("fr-FR") + " FCFA";
}

export default function Home() {
  const [selected, setSelected] = useState(services[0]);
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    device: "",
    area: "",
    problem: ""
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const filteredRepairers = useMemo(() => {
    const value = search.toLowerCase();
    return repairers.filter((repairer) => {
      return (
        repairer.name.toLowerCase().includes(value) ||
        repairer.area.toLowerCase().includes(value) ||
        repairer.specialty.toLowerCase().includes(value)
      );
    });
  }, [search]);

  const updateForm = (field, value) => {
    setForm({ ...form, [field]: value });
    setSent(false);
  };

  const chooseService = (service) => {
    setSelected(service);
    document
      .getElementById("details")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const sendWhatsApp = () => {
    if (!form.name || !form.phone || !form.device || !form.problem) {
      setError("Remplis ton nom, ton numéro, ton téléphone et ta panne.");
      return;
    }
    setError("");
    const message =
      "Bonjour " + COMPANY.name +
      ", je m'appelle " + form.name +
      ". Téléphone : " + form.device +
      ". Service : " + selected.title +
      ". Quartier : " + (form.area || "Non précisé") +
      ". Panne : " + form.problem +
      ". Mon numéro : " + form.phone;
    window.open(
      "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message),
      "_blank"
    );
    setSent(true);
  };

  const orderAccessory = (item) => {
    const message =
      "Bonjour " + COMPANY.name +
      ", je veux commander : " + item.name +
      " à " + item.price.toLocaleString("fr-FR") + " FCFA.";
    window.open(
      "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message),
      "_blank"
    );
  };

  return (
    <main className="page">
      <header className="topbar">
        <a href="#" className="logo">🔧 {COMPANY.name}</a>
        <nav className="nav">
          <a href="#services">Services</a>
          <a href="#reparateurs">Réparateurs</a>
          <a href="#accessoires">Accessoires</a>
          <a href="#reservation">Réserver</a>
        </nav>
        <span className="hours">{COMPANY.hours}</span>
      </header>

      <section className="hero">
        <p className="badge">📍 {COMPANY.city} • Service 7j/7</p>
        <h1>{COMPANY.slogan}</h1>
        <p className="subtitle">
          Réparation iPhone et Android dès 30 minutes,
          réparateurs vérifiés, prix annoncés avant la réparation
          et réservation directe sur WhatsApp.
        </p>
        <div className="heroButtons">
          <a href="#reservation" className="primaryButton">
            Demander une réparation
          </a>
          <a href="#reparateurs" className="secondaryButton">
            Trouver un réparateur
          </a>
        </div>
        <div className="stats">
          <div><strong>30 min</strong><span>Réparation rapide</span></div>
          <div><strong>4,9/5</strong><span>Note des clients</span></div>
          <div><strong>7j/7</strong><span>Service disponible</span></div>
          <div><strong>226</strong><span>Fier du Burkina</span></div>
        </div>
      </section>

      <section className="section" id="services">
        <p className="smallTitle">NOS SERVICES</p>
        <h2>Que voulez-vous réparer aujourd'hui ?</h2>
        <div className="grid">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => chooseService(service)}
              className={
                selected.id === service.id ? "card active" : "card"
              }
            >
              <span className="icon">{service.icon}</span>
              <strong>{service.title}</strong>
              <span className="muted">{service.short}</span>
              <span className="price">{formatPrice(service.price)}</span>
              <span className="time">⏱️ {service.time}</span>
            </button>
          ))}
        </div>

        <div className="details" id="details">
          <div>
            <h3>{selected.icon} {selected.title}</h3>
            <p>{selected.details}</p>
          </div>
          <div className="detailsBox">
            <span>Prix</span>
            <strong>{formatPrice(selected.price)}</strong>
            <span>Durée estimée</span>
            <strong>{selected.time}</strong>
            <a href="#reservation">Réserver ce service</a>
          </div>
        </div>
      </section>

      <section className="section white" id="reparateurs">
        <p className="smallTitle">RÉPARATEURS VÉRIFIÉS</p>
        <h2>Trouvez un professionnel près de chez vous</h2>
        <input
          className="search"
          placeholder="Chercher un quartier, une ville, une spécialité..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="grid">
          {filteredRepairers.map((repairer) => (
            <article className="repairer" key={repairer.id}>
              <div className="avatar">👨‍🔧</div>
              <h3>{repairer.name}</h3>
              <p>📍 {repairer.area}</p>
              <p>Spécialité : {repairer.specialty}</p>
              <p className="rating">
                ★ {repairer.rating} ({repairer.reviews} avis)
              </p>
              {repairer.verified && (
                <span className="verified">✓ Vérifié PhoneFix</span>
              )}
            </article>
          ))}
        </div>
        {filteredRepairers.length === 0 && (
          <p className="empty">
            Aucun réparateur trouvé. Essayez Ouagadougou ou iPhone.
          </p>
        )}
      </section>

      <section className="section" id="accessoires">
        <p className="smallTitle">BOUTIQUE</p>
        <h2>Accessoires pour votre téléphone</h2>
        <div className="grid">
          {accessories.map((item) => (
            <article className="product" key={item.id}>
              <span className="icon">{item.icon}</span>
              <h3>{item.name}</h3>
              <p className="price">
                {item.price.toLocaleString("fr-FR")} FCFA
              </p>
              <button onClick={() => orderAccessory(item)}>
                Commander sur WhatsApp
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="section white">
        <p className="smallTitle">AVIS CLIENTS</p>
        <h2>Ils nous font confiance</h2>
        <div className="grid">
          {testimonials.map((item) => (
            <article className="testimonial" key={item.name}>
              <p className="stars">{item.stars}</p>
              <p>"{item.text}"</p>
              <strong>{item.name}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="reservation">
        <p className="smallTitle">RÉSERVATION</p>
        <h2>Demander une réparation</h2>
        <p>
          Service choisi : <strong>{selected.title}</strong>
          {" • "}{formatPrice(selected.price)}
        </p>
        <div className="form">
          <input
            placeholder="Ton nom complet"
            value={form.name}
            onChange={(e) => updateForm("name", e.target.value)}
          />
          <input
            placeholder="Ton numéro WhatsApp"
            value={form.phone}
            onChange={(e) => updateForm("phone", e.target.value)}
          />
          <input
            placeholder="Ton téléphone : iPhone 11, Tecno Spark 20..."
            value={form.device}
            onChange={(e) => updateForm("device", e.target.value)}
          />
          <input
            placeholder="Ton quartier ou ta ville"
            value={form.area}
            onChange={(e) => updateForm("area", e.target.value)}
          />
          <textarea
            placeholder="Décris ta panne : écran cassé, batterie faible, ne charge plus..."
            value={form.problem}
            onChange={(e) => updateForm("problem", e.target.value)}
            rows={4}
          />
          {error && <p className="error">{error}</p>}
          {sent && (
            <p className="success">
              Ta demande est prête dans WhatsApp. Appuie sur Envoyer là-bas.
            </p>
          )}
          <button className="sendButton" onClick={sendWhatsApp}>
            Envoyer ma demande sur WhatsApp
          </button>
        </div>
      </section>

      <section className="section white">
        <p className="smallTitle">QUESTIONS FRÉQUENTES</p>
        <h2>Avant de venir nous voir</h2>
        {faqs.map((faq, index) => (
          <div className="faq" key={faq.question}>
            <button onClick={() => setOpenFaq(index)}>
              {faq.question}
              <span>{openFaq === index ? "−" : "+"}</span>
            </button>
            {openFaq === index && <p>{faq.answer}</p>}
          </div>
        ))}
      </section>

      <section className="international">
        <h2>PhoneFix Pro 226 devient international</h2>
        <p>
          Né au Burkina Faso, notre objectif est de connecter
          les clients et les réparateurs dans toute l'Afrique
          et dans la diaspora.
        </p>
        <div className="countries">
          {countries.map((country) => (
            <span key={country}>{country}</span>
          ))}
        </div>
      </section>

      <footer className="footer">
        <strong>🔧 {COMPANY.name}</strong>
        <p>{COMPANY.city} • {COMPANY.hours}</p>
        <p>© 2026 {COMPANY.name}</p>
        <p>Innovation • Technologie • International</p>
      </footer>

      <style jsx>{`
        * { box-sizing: border-box; }
        .page {
          font-family: Arial, sans-serif;
          background: #f4f7fc;
          color: #17233b;
          min-height: 100vh;
        }
        .topbar {
          position: sticky;
          top: 0;
          z-index: 10;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 15px 20px;
          background: white;
          box-shadow: 0 2px 14px rgba(16, 42, 82, 0.08);
        }
        .logo { color: #174a9c; font-size: 20px; font-weight: bold; text-decoration: none; white-space: nowrap; } .logoImage { width: 52px; height: 52px; object-fit: contain; border-radius: 12px; vertical-align: middle; margin-right: 10px; }
        .nav { display: flex; gap: 18px; }
        .nav a { color: #33445e; text-decoration: none; font-weight: bold; }
        .hours { color: #159947; font-size: 14px; font-weight: bold; }
        .hero {
          padding: 64px 20px 48px;
          text-align: center;
          color: white;
          background: linear-gradient(135deg, #102a52, #2455ad, #2b7de9);
        }
        .badge {
          display: inline-block;
          padding: 8px 15px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.16);
        }
        .hero h1 {
          max-width: 820px;
          margin: 20px auto;
          font-size: 44px;
          line-height: 1.12;
        }
        .subtitle {
          max-width: 680px;
          margin: 0 auto 26px;
          font-size: 18px;
          line-height: 1.6;
        }
        .heroButtons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .primaryButton, .secondaryButton {
          padding: 15px 22px;
          border-radius: 14px;
          font-weight: bold;
          text-decoration: none;
        }
        .primaryButton { background: white; color: #174a9c; }
        .secondaryButton {
          color: white;
          border: 2px solid rgba(255, 255, 255, 0.7);
        }
        .stats {
          max-width: 850px;
          margin: 36px auto 0;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        .stats div {
          padding: 16px 8px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.13);
        }
        .stats strong, .stats span { display: block; }
        .stats strong { font-size: 23px; margin-bottom: 5px; }
        .stats span { font-size: 13px; opacity: 0.9; }
        .section {
          max-width: 1080px;
          margin: 0 auto;
          padding: 44px 20px;
        }
        .section.white {
          max-width: none;
          padding-left: max(20px, calc((100% - 1040px) / 2));
          padding-right: max(20px, calc((100% - 1040px) / 2));
          background: white;
        }
        .smallTitle {
          color: #2455ad;
          font-size: 13px;
          font-weight: bold;
          letter-spacing: 1.5px;
        }
        .section h2 { font-size: 30px; margin: 8px 0 22px; }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 15px;
        }
        .card, .repairer, .product, .testimonial {
          padding: 20px;
          border: 2px solid #dbe5f3;
          border-radius: 18px;
          background: white;
        }
        .card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          text-align: left;
          cursor: pointer;
          font-size: 15px;
        }
        .card.active {
          border-color: #2455ad;
          box-shadow: 0 10px 28px rgba(36, 85, 173, 0.16);
        }
        .icon { font-size: 34px; }
        .muted { color: #5b6b82; line-height: 1.45; }
        .price { color: #159947; font-weight: bold; }
        .time { color: #5b6b82; font-size: 14px; }
        .details {
          margin-top: 18px;
          padding: 22px;
          display: flex;
          justify-content: space-between;
          gap: 24px;
          border-radius: 18px;
          background: white;
          border: 1px solid #dbe5f3;
          line-height: 1.65;
        }
        .detailsBox {
          min-width: 210px;
          padding: 18px;
          border-radius: 16px;
          background: #eef4ff;
        }
        .detailsBox span, .detailsBox strong { display: block; }
        .detailsBox strong { margin: 4px 0 14px; font-size: 18px; }
        .detailsBox a {
          display: block;
          padding: 12px;
          text-align: center;
          border-radius: 12px;
          background: #2455ad;
          color: white;
          font-weight: bold;
          text-decoration: none;
        }
        .search {
          width: 100%;
          padding: 15px;
          margin-bottom: 18px;
          border: 1px solid #cbd8ea;
          border-radius: 14px;
          font-size: 16px;
        }
        .avatar { font-size: 42px; }
        .rating { color: #f59e0b; font-weight: bold; }
        .verified {
          display: inline-block;
          padding: 6px 10px;
          border-radius: 999px;
          background: #e7f7ec;
          color: #137333;
          font-size: 13px;
          font-weight: bold;
        }
        .empty { text-align: center; color: #5b6b82; }
        .product button {
          width: 100%;
          padding: 12px;
          border: 0;
          border-radius: 12px;
          background: #16a34a;
          color: white;
          font-weight: bold;
          cursor: pointer;
        }
        .stars { color: #f59e0b; font-size: 19px; }
        .testimonial { line-height: 1.6; }
        .form {
          padding: 22px;
          border-radius: 18px;
          background: white;
          border: 1px solid #dbe5f3;
        }
        .form input, .form textarea {
          display: block;
          width: 100%;
          padding: 14px;
          margin: 12px 0;
          border: 1px solid #cbd8ea;
          border-radius: 12px;
          font-size: 16px;
          font-family: Arial, sans-serif;
        }
        .sendButton {
          width: 100%;
          padding: 16px;
          border: 0;
          border-radius: 14px;
          background: #16a34a;
          color: white;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
        }
        .error { color: #c62828; font-weight: bold; }
        .success { color: #137333; font-weight: bold; }
        .faq {
          margin-bottom: 10px;
          border: 1px solid #dbe5f3;
          border-radius: 14px;
          overflow: hidden;
        }
        .faq button {
          width: 100%;
          padding: 16px;
          display: flex;
          justify-content: space-between;
          border: 0;
          background: #f4f7fc;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          text-align: left;
        }
        .faq p { padding: 0 16px 16px; line-height: 1.6; }
        .international {
          padding: 52px 20px;
          text-align: center;
          color: white;
          background: linear-gradient(135deg, #102a52, #2455ad);
        }
        .international p {
          max-width: 680px;
          margin: 14px auto 24px;
          line-height: 1.65;
        }
        .countries {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .countries span {
          padding: 9px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.14);
          font-weight: bold;
        }
        .footer {
          padding: 32px 20px;
          text-align: center;
          background: #0b1e3a;
          color: white;
          line-height: 1.6;
        }
        @media (max-width: 760px) {
          .nav, .hours { display: none; }
          .hero h1 { font-size: 32px; }
          .stats { grid-template-columns: repeat(2, 1fr); }
          .details { flex-direction: column; }
          .section h2 { font-size: 25px; }
        }
      `}</style>
    </main>
  );
}
