import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Catalogue — bookmark manager",
  description: "Save links. Tag them. Find them again.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#E9E4D8] text-[#1F2A24]">
        {children}
      </body>
    </html>
  );
}
