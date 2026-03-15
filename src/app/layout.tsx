import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vasul Chauhan | Brand Manager & Consultant",
  description: "Architect of Exceptional Dining Experiences. Portfolio of Vasul Chauhan, seasoned F&B and Hospitality Brand Manager/Consultant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400,300&display=swap" rel="stylesheet" />
      </head>
      <body className={`${playfair.variable} font-sans antialiased bg-midnight text-cream min-h-[100dvh]`}>
        {children}
      </body>
    </html>
  );
}
