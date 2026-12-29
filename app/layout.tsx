import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareMatch RO | Îngrijire la domiciliu",
  description: "Găsește îngrijitori de încredere pentru părinți și bunici în România.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
