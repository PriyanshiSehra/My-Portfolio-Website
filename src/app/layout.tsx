import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono, Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const playfair = Playfair_Display({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Priyanshi Sehra — CS Engineer, Builder, Creator",
  description:
    "Portfolio of Priyanshi Sehra — Computer Science Engineering student at IIT Jammu. Explore my projects, skills, and the person behind the code.",
  keywords: [
    "Priyanshi Sehra",
    "IIT Jammu",
    "portfolio",
    "computer science",
    "developer",
    "machine learning",
  ],
  openGraph: {
    title: "Priyanshi Sehra — CS Engineer, Builder, Creator",
    description:
      "Computer Science Engineering student at IIT Jammu. Building at the intersection of technology and creativity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${playfair.variable} ${greatVibes.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Music&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg text-text">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
