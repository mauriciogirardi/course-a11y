import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Acessibilidade na web",
  description: "Sobre a acessibilidade na nossa vida.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        cz-shortcut-listen="true"
        className={`${roboto.variable} antialiased px-4 bg-[#121214] text-white min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
