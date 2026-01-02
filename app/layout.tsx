import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Review Reply Generator",
  description:
    "Analyze Google reviews, determine sentiment, and craft SEO-friendly replies automatically.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
