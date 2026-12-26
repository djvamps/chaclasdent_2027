import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "ChaclasDent | Donde la experiencia se une a tu sonrisa",
  description:
    "Atención dental avanzada y tratamientos sin dolor con especialistas experimentados y tecnología de vanguardia.",
  manifest: "/manifest.json",
  openGraph: {
    title: "ChaclasDent | Clínica Dental Moderna",
    description:
      "Atención dental avanzada y tratamientos sin dolor con especialistas experimentados.",
    type: "website",
    locale: "es_ES",
    siteName: "ChaclasDent",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChaclasDent | Clínica Dental Moderna",
    description:
      "Atención dental avanzada y tratamientos sin dolor con especialistas experimentados.",
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
        <SmoothScrollProvider>
          {children}
          <WhatsAppButton
            phoneNumber="51962280194"
            message="Hola ChaclasDent, me gustaría agendar una cita."
          />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
