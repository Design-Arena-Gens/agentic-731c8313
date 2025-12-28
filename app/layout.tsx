import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Job Matcher Agent",
  description: "AI-powered resume analyzer that finds suitable jobs daily",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
