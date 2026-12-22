import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reannillion",
  description: "How well do you know Reanna? Find the rarest answer in her universe.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
