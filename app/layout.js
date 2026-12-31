export const metadata = {
  title: {
    default: "PhoneFix Pro 226 | Réparation de téléphones au Burkina Faso",
    template: "%s | PhoneFix Pro 226"
  },
  description:
    "PhoneFix Pro 226 : réparation iPhone et Android à Ouagadougou, réparateurs vérifiés, réservation WhatsApp, accessoires et service rapide 7j/7 au Burkina Faso.",
  keywords: [
    "PhoneFix Pro 226",
    "réparation téléphone Ouagadougou",
    "réparation iPhone Burkina Faso",
    "réparation Android",
    "réparateur téléphone",
    "écran cassé",
    "batterie téléphone",
    "Tecno",
    "Infinix",
    "Samsung"
  ],
  authors: [{ name: "PhoneFix Pro 226" }],
  creator: "PhoneFix Pro 226",
  publisher: "PhoneFix Pro 226",
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "PhoneFix Pro 226 | Votre téléphone réparé vite",
    description:
      "Réparation iPhone et Android, réparateurs vérifiés et réservation WhatsApp à Ouagadougou. Service 7j/7.",
    siteName: "PhoneFix Pro 226",
    locale: "fr_BF",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "PhoneFix Pro 226",
    description:
      "Réparation de téléphones au Burkina Faso : iPhone, Android, accessoires et réparateurs de confiance."
  },
  category: "technology"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#174a9c"
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily: "Arial, Helvetica, sans-serif",
          backgroundColor: "#f4f7fc",
          color: "#17233b"
        }}
      >
        {children}
      </body>
    </html>
  );
}