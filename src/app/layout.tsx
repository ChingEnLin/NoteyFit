import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NoteyFit | Fitness Management Center",
  description: "Your modern Notion-powered fitness tracker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main className="app-layout">
          {children}
        </main>
      </body>
    </html>
  );
}
