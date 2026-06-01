import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AssessAI | Intelligent assessment platform",
  description: "AI-powered assessment, analytics, and adaptive learning for ambitious learners.",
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
