
"use client";

import { useState } from "react";

const services = [
  {
    icon: "📱",
    title: "Réparation iPhone",
    description: "Écran, batterie, connecteur de charge et diagnostic.",
  },
  {
    icon: "🤖",
    title: "Réparation Android",
    description: "Samsung, Tecno et autres marques Android.",
  },
  {
    icon: "🔎",
    title: "Trouver un réparateur",
    description: "Recherchez des professionnels près de chez vous.",
  },
  {
    icon: "📅",
    title: "Réservation",
    description: "Préparez votre demande de réparation.",
  },
  {
    icon: "🎧",
    title: "Accessoires",
    description: "Découvrez les accessoires pour vos appareils.",
  },
  {
    icon: "🌍",
    title: "Services internationaux",
    description: "Une plateforme pensée pour connecter les utilisateurs partout dans le monde.",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredServices = services.filter((service) =>
    (service.title + " " + service.description)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; }
        main { color: #172033; background: #f5f7fb; min-height: 100vh; }
        .container { max-width: 1150px; margin: auto; padding: 24px; }
        .header { display:flex; justify-content:space-between; align-items:center; gap:15px; flex-wrap:wrap; }
        .logo { font-size:25px; font-weight:800; color:#123b85; }
        .badge { background:#e5edff; color:#1749a5; padding:9px 15px; border-radius:25px; font-weight:bold; }
        .hero { background:linear-gradient(135deg,#102f70,#1765c5); color:white; padding:65px 25px; border-radius:24px; margin-top:30px; text-align:center; }
        .hero h1 { font-size:clamp(30px,5vw,49px); margin:0 0 18px; }
        .hero p { font-size:18px; line-height:1.7; max-width:700px; margin: auto; color:#e4edff; }
        .btn { display:inline-block; margin-top:25px; background:#fff; color:#1749a5; padding:15px 25px; border-radius:10px; text-decoration:none; font-weight:bold; }
        .section { margin-top:55px; }
        .section h2 { font-size:29px; margin-bottom:12px; }
        .muted { color:#68758b; line-height:1.7; }
        .search { width:100%; padding:16px; border:1px solid #d7dfeb; border-radius:12px; font-size:16px; margin:20px 0; }
        .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:18px; }
        .service { background:white; padding:25px; border-radius:16px; border:1px solid #e8edf5; }
        .service-icon { font-size:35px; }
        .service h3 { margin-bottom:10px; }
        .steps { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:18px; }
        .step { background:white; border-radius:15px; padding:22px; }
        .number { color:#1765c5; font-size:28px; font-weight:bold; }
        .contact { background:#102f70; color:white; padding:35px; border-radius:20px; text-align:center; }
        .footer { text-align:center; padding:35px 10px; color:#68758b; }
        a:focus, input:focus { outline:2px solid #4a91ff; outline-offset:3px; }
        @media(max-width:600px) {
          .container { padding:16px; }
          .hero { padding:45px 18px; }
          .hero p { font-size:16px; }
        }
      `}</style>

      <div className="container">
        <header className="header">
          <div className="logo">📱 PhoneFix Pro226</div>
          <span className="badge">🌍 International</span>
        </header>

        <section className="hero">
          <h1>Votre téléphone mérite le meilleur.</h1>
          <p>
            Découvrez une nouvelle façon de trouver des réparateurs,
            préparer vos réparations et accéder aux services pour
            vos appareils iPhone et Android.
          </p>
          <a className="btn" href="#services">
            Découvrir nos services →
          </a>
        </section>

        <section className="section" id="services">
          <h2>Nos services</h2>
          <p className="muted">
            Toutes les solutions pour vos téléphones au même endroit.
          </p>

          <input
            className="search"
            type="search"
            placeholder="Rechercher un service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="grid">
            {filteredServices.map((service) => (
              <article className="service" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p className="muted">{service.description}</p>
                <a href="#contact">En savoir plus →</a>
              </article>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <p className="muted">Aucun service trouvé.</p>
          )}
        </section>

        <section className="section">
          <h2>Comment ça fonctionne ?</h2>
          <div className="steps">
            <div className="step">
              <div className="number">01</div>
              <h3>Choisissez</h3>
              <p className="muted">Sélectionnez le service dont vous avez besoin.</p>
            </div>
            <div className="step">
              <div className="number">02</div>
              <h3>Recherchez</h3>
              <p className="muted">Identifiez la solution adaptée à votre téléphone.</p>
            </div>
            <div className="step">
              <div className="number">03</div>
              <h3>Préparez votre réparation</h3>
              <p className="muted">Organisez votre demande de service.</p>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <h2>Bienvenue sur PhoneFix Pro226</h2>
          <p>
            Notre ambition : rendre les services de réparation
            de téléphones plus accessibles partout dans le monde.
          </p>
          <a className="btn" href="#services">
            Explorer les services
          </a>
        </section>

        <footer className="footer">
          <strong>PhoneFix Pro226</strong>
          <p>© 2026 PhoneFix Pro226. Tous droits réservés.</p>
          <p>Innovation • Technologie • International</p>
        </footer>
      </div>
    </main>
  );
}
