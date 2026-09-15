import type { Metadata } from "next";
import localFont from "next/font/local";
import { CookieBar } from "@/components/layout/CookieBar";
import { StickyCta } from "@/components/layout/StickyCta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { site } from "@/content/site";
import "@/styles/globals.css";

/**
 * ITC Avant Garde Md, het enige gewicht dat de site gebruikt (body en koppen
 * staan op 500; font-synthesis staat uit, dus zwaardere gewichten renderen ook
 * als Md). Preload, want het LCP-element is een woord uit de hero-kop.
 *
 * De variabele staat op <html> en niet op <body>: tokens.css leest hem op
 * :root. Op body was hij daar ongedefinieerd, waardoor --font-display en
 * --font-body ongeldig werden en de hele site op het systeemfont terugviel.
 */
const avantGarde = localFont({
  src: "../styles/fonts/ITCAvantGardeStd-Md.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-itc-avant-garde-md",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.metadata.title,
  description: site.metadata.description,
  openGraph: {
    title: site.metadata.title,
    description: site.metadata.description,
    siteName: site.brand.name,
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={site.locale} className={avantGarde.variable}>
      <body>
        <SmoothScroll>
          <Nav
            brand={site.brand}
            links={site.navigation}
            cta={site.primaryCta}
            email={site.footer.email}
            labels={site.navLabels}
            socialLinks={site.socialLinks}
          />
          <PageTransition>{children}</PageTransition>
          <Footer
            content={site.footer}
            brandName={site.brand.name}
            socialLabel={site.navLabels.social}
            socialLinks={site.socialLinks}
          />
          {/* Direct in de layout, niet in een sectie: binnen een gepinde sectie
              beweegt position: fixed mee met de pin. */}
          <StickyCta />
          <CookieBar copy={site.cookie} />
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
