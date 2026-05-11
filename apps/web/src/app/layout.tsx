import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Login E2E",
  description: "Trabalho de testes E2E com Cypress"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
