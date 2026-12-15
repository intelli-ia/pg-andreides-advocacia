import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import Script from "next/script";
import MotionProvider from "@/components/ui/MotionProvider";
import { GA_ID, GTM_ID, SITE_URL, WHATSAPP_PHONE } from "@/lib/config";
import { AREAS, BRAND, SEO } from "@/lib/content";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-poppins",
});

const description = SEO.description + (WHATSAPP_PHONE ? SEO.descriptionWhatsapp : "");
const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: BRAND };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO.title,
  description,
  keywords: SEO.keywords,
  alternates: { canonical: "/" },
  openGraph: { title: SEO.title, description, type: "website", locale: "pt_BR", siteName: BRAND, url: "/", images: [ogImage] },
  twitter: { card: "summary_large_image", title: SEO.title, description, images: [ogImage.url] },
};

export const viewport: Viewport = { themeColor: "#142b3b" };

/** Dados estruturados: somente informações confirmadas na copy. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og.jpg`,
  logo: `${SITE_URL}/marca/logo-completa.svg`,
  description: "Assessoria jurídica em Direito Agrário e Tributário, com atuação em crédito rural e endividamento rural.",
  ...(WHATSAPP_PHONE ? { telephone: `+${WHATSAPP_PHONE}` } : {}),
  founder: { "@type": "Person", name: "Marcos Andreides", jobTitle: "Advogado", identifier: "OAB/BA 80.252" },
  sameAs: ["https://www.instagram.com/andreides_advocacia/"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Áreas de atuação jurídica",
    itemListElement: AREAS.featured.map((area) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: area.title,
        description: area.text,
      },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${playfair.variable} ${poppins.variable}`}>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W7W8WVC6"></script>
        {GA_ID && <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}></script>}
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  ${GA_ID ? `gtag('config', '${GA_ID}');` : ""}
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="api.whatsapp.com"], a[href*="wa.me"]') : null;
    if (a) gtag('event', 'whatsapp_click', { link_url: a.href });
  });
`,
          }}
        />
      </head>
      <body className="font-body antialiased">
        {/* sem JavaScript, o conteúdo animado continua visível */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>{children}</MotionProvider>
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
