import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Travel Agent System",
  description: "AI Agent system for managing business travelers, flights, and hotels",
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
