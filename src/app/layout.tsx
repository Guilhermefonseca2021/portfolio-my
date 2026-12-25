import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const serifDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl && typeof envUrl === "string" && envUrl.trim() !== "") {
    try {
      new URL(envUrl);
      return envUrl;
    } catch {
      // invalid URL — fall through to default
    }
  }
  return "https://fonsecae.dev";
}

export const metadata: Metadata = {
  title: {
    template: "%s | Fonsecae.dev",
    default: "Fonsecae.dev — Portfólio",
  },
  description:
    "Guilherme Fonseca — Engenheiro de Software e Designer especializado na criação de soluções digitais modernas, sistemas, aplicações web e automações.",
  metadataBase: new URL(getSiteUrl()),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Fonsecae.dev",
    title: "Fonsecae.dev — Portfólio de Engenharia de Software",
    description:
      "Guilherme Fonseca — Desenvolvedor Full Stack, arquiteto de sistemas e especialista em UX/UI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fonsecae.dev — Portfólio",
    description:
      "Guilherme Fonseca — Engenheiro de Software e Designer especializado em soluções digitais modernas.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050615",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${grotesk.variable} ${serifDisplay.variable} ${jetbrainsMono.variable} font-sans`} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
