import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hamna Zahid — AI & Data Systems",
  description:
    "Hamna Zahid is an AI and data engineer working across data platforms, machine learning systems, cloud infrastructure and LLMOps.",
  metadataBase: new URL("https://hamnazahid.com"),
  openGraph: {
    title: "Hamna Zahid — AI & Data Systems",
    description: "Building, measuring and understanding intelligent systems.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
