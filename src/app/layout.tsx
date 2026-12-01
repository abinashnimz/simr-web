import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import React from "react";
import { Toaster } from "sonner";
import { barlow, exo, michroma, orbitron } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://xesports.app"),
  title: {
    default: "SIMR – The Future of Simulator Racing",
    template: "%s | SIMR",
  },
  description: "Experience the future of competitive simulator racing with SIMR. Join a global sim racing community, compete in high-end racing tournaments, and race on world-class simulator rigs across the Middle East, South Africa, and South Asia.",
  keywords: [
    "sim racing",
    "simulator racing",
    "SIMR",
    "competitive sim racing",
    "sim racing tournaments",
    "best sim racing in Middle East",
    "best sim racing in South Africa",
    "best sim racing in South Asia",
    "professional racing simulators",
    "esports racing",
    "virtual motorsport"
  ],
  authors: [{ name: "SIMR Team" }],
  openGraph: {
    title: "SIMR – The Future of Simulator Racing",
    description: "Experience the future of competitive simulator racing with SIMR. Join a global sim racing community, compete in high-end racing tournaments, and race on world-class simulator rigs across the Middle East, South Africa, and South Asia.",
    url: "/",
    siteName: "SIMR",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SIMR – The Future of Simulator Racing",
    description: "Experience the future of competitive simulator racing with SIMR. Join a global sim racing community, compete in high-end racing tournaments, and race on world-class simulator rigs across the Middle East, South Africa, and South Asia.",
    creator: "@xesports",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${exo.variable} ${michroma.variable} ${orbitron.variable}`} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WJXXVRRW');`}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body className={`font-sans antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WJXXVRRW"
          height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe></noscript>
        {/* End Google Tag Manager (noscript) */}
        <Toaster position="top-right" richColors />
        {children}
      </body>
    </html>
  );
}