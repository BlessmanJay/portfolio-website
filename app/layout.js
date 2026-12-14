import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Blessed John | Portfolio",
  description:
    "A portfolio showcasing my selected work, skills, and experience.",
  openGraph: {
    title: "Blessed John | Portfolio",
    description: "Selected work, skills, and experience.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
