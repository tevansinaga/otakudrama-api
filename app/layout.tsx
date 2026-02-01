import "./globals.css"; // Baris ini WAJIB ada di paling atas
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Otakudrama API Documentation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}