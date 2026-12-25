
"use client";

import { useState } from "react";

const services = [
  {
    icon: "📱",
    title: "Réparation iPhone",
    description: "Écran, batterie, connecteur de charge et diagnostic.",
    details: "Solutions pour les iPhone : remplacement d'écran, batterie, connecteur de charge, caméra et diagnostic.",
  },
  {
    icon: "🤖",
    title: "Réparation Android",
    description: "Samsung, Tecno et autres marques Android.",
    details: "Réparation de téléphones Samsung, Tecno, Xiaomi, Oppo, Google Pixel et autres appareils Android.",
  },
  {
    icon: "🔎",
    title: "Trouver un réparateur",
    description: "Recherchez des professionnels près de chez vous.",
    details: "Une plateforme destinée à aider les utilisateurs à trouver des professionnels de la réparation.",
  },
  {
    icon: "📅",
    title: "Réservation",
    description: "Préparez votre demande de réparation.",
    details: "Préparez une demande avec votre appareil, votre problème et vos coordonnées.",
  },
  {
    icon: "🎧",
    title: "Accessoires",
    description: "Découvrez les accessoires pour vos appareils.",
    details: "Découvrez les accessoires compatibles avec vos téléphones et appareils mobiles.",
  },
  {
    icon: "🌍",
    title: "Services internationaux",
    description: "Une plateforme pensée pour connecter les utilisateurs partout dans le monde.",
    details: "PhoneFix Pro226 a pour ambition de connecter les utilisateurs et les professionnels à l'échelle internationale.",
  },
];

const steps = [
  {
    number: "01",
    title: "Choisissez",
    description: "Sélectionnez le service dont vous avez besoin.",
  },
  {
    number: "02",
    title: "Recherchez",
    description: "Identifiez la solution adaptée à votre téléphone.",
  },
  {
    number: "03",
    title: "Préparez votre réparation",
    description: "Organisez votre demande de service.",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState(null);
  const [confirmation, setConfirmation] = useState("");

  const filteredServices = services.filter((service) =>
    (service.title + " " + service.description)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setConfirmation(
      "Votre demande a été préparée. Attention : elle n'est pas encore transmise à un réparateur. La connexion au système de réservation sera ajoutée lors de la prochaine étape."
    );

    form.reset();
  }

  return (
    <main>
      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        main {
          color: #172033;
          background: #f4f7fc;
          font-family: Arial, sans-serif;
          min-height: 100vh;
        }

        .container {
          max-width: 1150px;
          margin: auto;
          padding: 25px 20px;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .logo {
          font-size: 24px;
          font-weight: 800;
        }

        .badge {
          background: #e5edff;
          color: #2455ad;
          padding: 9px 15px;
          border-radius: 30px;
          font-size: 14px;
        }

        .hero {
          background: linear-gradient(135deg, #102f70, #2865c4);
          color: white;
          padding: 65px 25px;
          border-radius: 25px;
          text-align: center;
          margin-top: 35px;
        }

        .hero h1 {
          font-size: clamp(30px, 5vw, 49px);
          margin-bottom: 20px;
        }

        .hero p {
          font-size: 18px;
          line-height: 1.7;
          max-width: 700px;
          margin: auto;
        }

        .btn {
          display: inline-block;
          background: white;
          color: #2455ad;
          padding: 16px 25px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: bold;
          border: none;
          cursor: pointer;
          margin-top: 25px;
          font-size: 16px;
        }

        .section {
          margin-top: 65px;
        }

        .section h2 {
          font-size: 30px;
          margin-bottom: 15px;
        }

        .muted {
          color: #68758b;
          line-height: 1.7;
        }

        .search {
          width: 100%;
          padding: 17px;
          border: 1px solid #d9e1ef;
          border-radius: 12px;
          font-size: 17px;
          margin: 20px 0;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .service {
          background: white;
          padding: 28px;
          border-radius: 20px;
          border: 1px solid #e5eaf3;
        }

        .service-icon {
          font-size: 36px;
        }

        .service h3 {
          font-size: 22px;
          margin-bottom: 10px;
        }

        .service button {
          color: #2455ad;
          background: none;
          border: none;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
          padding: 8px 0;
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .step {
          background: white;
          border-radius: 18px;
          padding: 25px;
        }

        .number {
          color: #2865c4;
          font-size: 30px;
          font-weight: bold;
        }

        .contact {
          background: #102f70;
          color: white;
          border-radius: 22px;
          padding: 35px 25px;
          margin-top: 65px;
        }

        .contact form {
          display: grid;
          gap: 14px;
          max-width: 600px;
          margin: 25px auto 0;
        }

        .contact input,
        .contact textarea {
          width: 100%;
          padding: 15px;
          border-radius: 9px;
          border: none;
          font-size: 16px;
        }

        .contact button {
          background: white;
          color: #102f70;
          border: none;
          border-radius: 10px;
          padding: 16px;
          font-size: 17px;
          font-weight: bold;
          cursor: pointer;
        }

        .detail {
          background: white;
          border-radius: 18px;
          padding: 25px;
          margin-top: 25px;
          border: 1px solid #dce5f2;
        }

        .detail button {
          background: #2455ad;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 9px;
          cursor: pointer;
        }

        .success {
          background: #e5edff;
          color: #173b78;
          padding: 15px;
          border-radius: 10px;
          line-height: 1.6;
        }

        .footer {
          text-align: center;
          padding: 40px 10px;
          color: #68758b;
          line-height: 2;
        }

        @media (max-width: 700px) {
          .grid,
          .steps {
            grid-template-columns: 1fr;
          }

          .hero {
            padding: 45px 20px;
          }

          .service {
            padding: 25px;
          }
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
            Découvrez une nouvelle façon de trouver des solutions,
            préparer vos réparations et accéder aux services
            pour vos appareils iPhone et Android.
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
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="grid">
            {filteredServices.map((service) => (
              <article className="service" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p className="muted">{service.description}</p>
                <button
                  onClick={() => setSelectedService(service)}
                >
                  En savoir plus →
                </button>
              </article>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <p className="muted">Aucun service trouvé.</p>
          )}

          {selectedService && (
            <div className="detail">
              <h2>{selectedService.icon} {selectedService.title}</h2>
              <p className="muted">{selectedService.details}</p>
              <a className="btn" href="#demande">
                Préparer une demande →
              </a>
              <br /><br />
              <button onClick={() => setSelectedService(null)}>
                Fermer
              </button>
            </div>
          )}
        </section>

        <section className="section">
          <h2>Comment ça fonctionne ?</h2>
          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.number}>
                <div className="number">{step.number}</div>
                <h3>{step.title}</h3>
                <p className="muted">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="demande">
          <h2>Préparez votre demande de réparation</h2>
          <p>
            Renseignez les informations de votre appareil.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Votre nom complet"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Votre adresse e-mail"
              required
            />

            <input
              name="country"
              placeholder="Votre pays et votre ville"
              required
            />

            <input
              name="device"
              placeholder="Modèle du téléphone"
              required
            />

            <textarea
              name="problem"
              placeholder="Décrivez votre problème..."
              rows="4"
              required
            />

            <button type="submit">
              Préparer ma demande
            </button>
          </form>

          {confirmation && (
            <p className="success">{confirmation}</p>
          )}
        </section>

        <section className="hero">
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
