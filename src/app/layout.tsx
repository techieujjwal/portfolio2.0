import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { JsonLd } from "@/components/seo/json-ld";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ScrollProgress } from "@/components/animations/scroll-progress";
import { Providers } from "./providers";
import { generateMetadata } from "./metadata";

export const metadata: Metadata = generateMetadata();

export const viewport: Viewport = {
  themeColor: "#101110",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${jetbrainsMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <noscript>
          <style>{`[data-hero-content]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd nonce={nonce} />
        <Providers>
          <CustomCursor />
          <ScrollProgress />
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <div className="relative flex min-h-screen flex-col bg-background">
            <Navbar />
            <PageWrapper>
              <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
                {children}
              </main>
            </PageWrapper>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
