
export default function Home() {
  const services = [
    "Réparation iPhone et Android",
    "Recherche de réparateurs",
    "Réservation de réparation",
    "Vente d'accessoires",
    "Assistance et solutions",
    "Services internationaux"
  ];

  return (
    <main style={{
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      background: "#f4f7fb",
      color: "#14213d",
      padding: "25px 20px"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <h2>PhoneFix Pro226</h2>
        <span>🌍 International</span>
      </header>

      <section style={{
        textAlign: "center",
        padding: "75px 10px"
      }}>
        <h1 style={{ fontSize: "38px" }}>
          Votre téléphone mérite le meilleur.
        </h1>

        <p style={{
          fontSize: "18px",
          lineHeight: "1.7",
          color: "#526078"
        }}>
          Trouvez des solutions, des réparateurs
          et des services pour votre téléphone,
          partout dans le monde.
        </p>

        <a href="#services" style={{
          display: "inline-block",
          background: "#1769ff",
          color: "white",
          padding: "16px 25px",
          borderRadius: "12px",
          fontSize: "17px",
          textDecoration: "none",
          marginTop: "15px"
        }}>
          Découvrir les services
        </a>
      </section>

      <section id="services" style={{
        background: "white",
        padding: "25px",
        borderRadius: "16px"
      }}>
        <h2>Nos services</h2>

        {services.map((service, index) => (
          <div key={index} style={{
            padding: "17px",
            marginBottom: "12px",
            background: "#f4f7fb",
            borderRadius: "10px"
          }}>
            {service}
          </div>
        ))}

        <p style={{ color: "#526078" }}>
          PhoneFix Pro226 vous accompagne partout dans le monde.
        </p>
      </section>

      <footer style={{
        textAlign: "center",
        padding: "35px 0",
        color: "#64748b"
      }}>
        © 2026 PhoneFix Pro226. Tous droits réservés.
      </footer>
    </main>
  );
}
