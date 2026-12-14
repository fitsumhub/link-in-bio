import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import "./sections.css";
import "./home.css";
import "./motion.css";
import "./pages.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://liinks.co"),
  title: "Liinks — One link for everything",
  description:
    "Share everything you create, sell, and stand for, from one beautiful link in bio. Claim yours today.",
  openGraph: {
    title: "Liinks — One link for everything",
    description:
      "Share everything you create, sell, and stand for, from one beautiful link in bio. Claim yours today.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffd84d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
