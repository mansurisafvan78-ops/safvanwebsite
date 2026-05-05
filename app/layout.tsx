import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "Safvan Mansuri | Portfolio",
  description:
    "Portfolio of Safvan Mansuri showcasing skills, projects, and professional work.",
  openGraph: {
    title: "Safvan Mansuri | Portfolio",
    description:
      "Portfolio of Safvan Mansuri showcasing skills, projects, and professional work.",
    type: "website",
    locale: "en_US",
    siteName: "Safvan Mansuri Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Safvan Mansuri | Portfolio",
    description:
      "Portfolio of Safvan Mansuri showcasing skills, projects, and professional work.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${oswald.variable} antialiased`}>{children}</body>
    </html>
  );
}
