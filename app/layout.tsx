import type { Metadata } from "next";
import portrait from "./portrait.png";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hamna Zahid | AI Infrastructure Engineer",
    template: "%s | Hamna Zahid"
  },
  description:
    "Hire Hamna Zahid, an independent AI contractor and AI infrastructure engineer for production AI agents, LLMOps, MLOps, RAG and cloud ML systems.",
  metadataBase: new URL("https://hamnazahid.com"),
  alternates: {
    canonical: "/"
  },
  verification: {
    google: "10ALDyzcFSB20CQ3HhOpA8Uktu8nQL70o9jHnuSHjpU"
  },
  keywords: [
    "Hamna Zahid",
    "AI contractor",
    "AI engineer for hire",
    "AI consultant",
    "AI infrastructure engineer",
    "LLMOps consulting",
    "MLOps consulting",
    "production AI systems",
    "AI agents",
    "RAG systems"
  ],
  authors: [{ name: "Hamna Zahid", url: "https://hamnazahid.com" }],
  creator: "Hamna Zahid",
  publisher: "Hamna Zahid",
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Hamna Zahid | AI Contractor & Infrastructure Engineer",
    description:
      "Independent AI engineering for production agents, LLMOps, MLOps, RAG and cloud infrastructure.",
    type: "website",
    url: "/",
    siteName: "Hamna Zahid",
    locale: "en_US",
    images: [
      {
        url: portrait.src,
        width: portrait.width,
        height: portrait.height,
        alt: "Hamna Zahid, AI infrastructure engineer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamna Zahid | AI Contractor & Infrastructure Engineer",
    description:
      "Independent AI engineering for production agents, LLMOps, MLOps, RAG and cloud infrastructure.",
    images: [portrait.src]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
