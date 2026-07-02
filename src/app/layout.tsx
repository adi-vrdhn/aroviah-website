import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aroviah — Care Without Borders",
    template: "%s | Aroviah",
  },
  description:
    "Aroviah helps international patients access verified Indian hospitals, transparent treatment estimates, recovery stays, and end-to-end medical travel coordination.",
  keywords: [
    "medical tourism India",
    "international patient care",
    "treatment in India",
    "verified hospitals India",
    "medical travel coordination",
  ],
  openGraph: {
    title: "Aroviah — Care Without Borders",
    description:
      "Premium medical tourism concierge for international patients seeking verified surgical care in India.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      {
        url: "/favicon/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/favicon/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body
        suppressHydrationWarning
        className="antialiased min-h-screen bg-(--background) text-(--foreground)"
      >
        {children}
      </body>
    </html>
  );
}
