import type { Metadata } from "next";
import portrait from "./portrait.png";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hamna Zahid | Fractional AI Engineer",
    template: "%s | Hamna Zahid"
  },
  description:
    "Fractional AI Engineer partnering with founders and engineering teams to architect, manage, and refine production AI agent fleets, custom models, and cloud infrastructure.",
  metadataBase: new URL("https://hamnazahid.com"),
  alternates: {
    canonical: "/"
  },
  verification: {
    google: "10ALDyzcFSB20CQ3HhOpA8Uktu8nQL70o9jHnuSHjpU"
  },
  authors: [{ name: "Hamna Zahid", url: "https://hamnazahid.com" }],
  creator: "Hamna Zahid",
  publisher: "Hamna Zahid",
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Hamna Zahid | Fractional AI Engineer",
    description:
      "Fractional AI engineering for teams building production AI agent fleets, custom models, and retrieval systems.",
    type: "website",
    url: "/",
    siteName: "Hamna Zahid",
    locale: "en_US",
    images: [
      {
        url: portrait.src,
        width: portrait.width,
        height: portrait.height,
        alt: "Hamna Zahid, Fractional AI Engineer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamna Zahid | Fractional AI Engineer",
    description:
      "Fractional AI engineering for teams building production AI agent fleets, custom models, and retrieval systems.",
    images: [portrait.src]
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}