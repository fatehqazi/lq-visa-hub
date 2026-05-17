import type { Metadata } from "next";
import { businessData } from "@/lib/business-data";
import "./globals.css";

export const metadata: Metadata = {
  title: `${businessData.name} | Trusted Visa Consultancy in Pakistan`,
  description: businessData.description,
  keywords: [
    businessData.name,
    "visa consultant Pakistan",
    "visit visa Pakistan",
    "study abroad guidance",
    "visa documentation support",
    "tourist visa consultant",
  ],
  openGraph: {
    title: `${businessData.name} | ${businessData.tagline}`,
    description: businessData.description,
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
