import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Total Fit | 28-Day Yoga Strength Challenge",
  description: "A premium landing page for the Total Fit 28-Day Yoga Strength Challenge."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
