import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OYO App Store",
  description: "Your world of OYO, one tap away.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
  appleWebApp: { capable: true, title: "OYO Apps", statusBarStyle: "black-translucent" },
  openGraph: {
    title: "OYO App Store",
    description: "Your world of OYO, one tap away.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "OYO App Store" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OYO App Store",
    description: "Your world of OYO, one tap away.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
