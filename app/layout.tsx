import type { Metadata } from "next";
import "@fontsource-variable/public-sans/wght.css";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Escola Estadual Ernesto Alves de Oliveira",
  description:
    "Site institucional da Escola Estadual de Ensino Médio Ernesto Alves de Oliveira, em Santa Cruz do Sul/RS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">
          Pular para o conteúdo
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
