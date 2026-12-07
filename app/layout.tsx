import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const description =
  "CV de Hugo Richard, étudiant en BUT informatique à la recherche d'un stage de développement.";

const favicon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%231c1c1a'/%3E%3Ctext x='16' y='21' font-size='16' font-family='Georgia,serif' fill='%23f7f6f2' text-anchor='middle'%3EHR%3C/text%3E%3C/svg%3E";

const printCss =
  "data:text/css,:root{--fond:%23fff;--lien:%23000}.page{max-width:none;padding:0}.allers,.sommaire{display:none}section{break-inside:avoid}a{color:inherit;text-decoration:none}";

export const metadata: Metadata = {
  title: "Hugo Richard, CV",
  description,
  icons: { icon: favicon },
  openGraph: {
    title: "Hugo Richard, CV",
    description,
    locale: "fr_FR",
    type: "profile",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f6f2",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href={printCss} media="print" />
      </head>
      <body>{children}</body>
    </html>
  );
}
