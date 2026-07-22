import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Forkwise AI — Make clearer decisions",
  description:
    "Compare difficult choices, surface unknowns, and find a low-risk next step without giving up control.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
