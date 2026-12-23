
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      background: "#f4f7fb",
      color: "#14213d",
      padding: "30px 20px"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>PhoneFix Pro226</h2>
        <span>🌍 International</span>
      </header>

      <section style={{
        textAlign: "center",
        padding: "75px 10px"
      }}>
        <h1 style={{fontSize: "38px"}}>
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

        <button style={{
          background: "#1769ff",
          color: "white",
          border: "none",
          padding: "16px 25px",
          borderRadius: "12px",
          fontSize: "17px"
        }}>
          Découvrir les services
        </button>
      </section>

      <section>
        <h2>Tout pour votre téléphone</h2>
        <p>🔧 Réparation de téléphones</p>
        <p>📱 iPhone et Android</p>
        <p>🌍 Services dans tous les pays</p>
        <p>🤝 Trouver un professionnel</p>
        <p>🛒 Accessoires et solutions</p>
      </section>

      <footer style={{
        textAlign: "center",
        padding: "40px 0",
        color: "#64748b"
      }}>
        © 2026 PhoneFix Pro226. Tous droits réservés.
      </footer>
    </main>
  );
}
