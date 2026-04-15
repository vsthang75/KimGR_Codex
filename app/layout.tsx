import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kim Groups",
  description: "Luxury real estate and architectural landing page built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
