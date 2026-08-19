import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "507",
  description: "507",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
