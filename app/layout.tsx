import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inter.X.tionsZA — The Upper Karoo's Regional Connectivity Engine",
  description:
    "A dynamic regional marketplace connecting individuals and businesses across the Northern Cape / Upper Karoo. Find each other, work together, grow together.",
  openGraph: {
    title: "Inter.X.tionsZA",
    description: "The Upper Karoo's Regional Connectivity Engine",
    url: "https://interxtionsza.com",
    siteName: "Inter.X.tionsZA",
    images: [{ url: "/img/og.jpg", width: 1200, height: 630 }],
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inter.X.tionsZA",
    description: "The Upper Karoo's Regional Connectivity Engine",
    images: ["/img/og.jpg"],
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark h-full">
      <body className="min-h-full bg-[#0a0a0f] text-[#f4f1ea] antialiased">
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "#13131b",
              border: "1px solid rgba(255,255,255,0.07)",
              color: "#f4f1ea",
              fontFamily: "Inter, system-ui, sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
