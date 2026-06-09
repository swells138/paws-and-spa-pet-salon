import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paws & Spa Pet Salon | North Ridgeville, OH",
  description:
    "Pet grooming salon in North Ridgeville, Ohio offering baths, haircuts, nail care, and gentle coat care.",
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
