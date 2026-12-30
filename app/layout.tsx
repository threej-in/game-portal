import type { Metadata } from "next";
import Script from "next/script";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://threej.in";
const siteName = "Threej Games";
const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  title: {
    default: `${siteName} | Free Browser Games`,
    template: `%s | ${siteName}`,
  },
  description:
    "Play free browser games on Threej Games. Discover open-source arcade, puzzle, racing, board, and strategy games playable directly in your browser.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: `${siteName} | Free Browser Games`,
    description:
      "Play free browser games on Threej Games. Discover open-source arcade, puzzle, racing, board, and strategy games playable directly in your browser.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Free Browser Games`,
    description:
      "Play free browser games on Threej Games. Discover open-source arcade, puzzle, racing, board, and strategy games playable directly in your browser.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SiteHeader />
        <div className="px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8">
          {children}
        </div>
        {googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${googleAnalyticsId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
