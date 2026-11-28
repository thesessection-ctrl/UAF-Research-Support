import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Research Support | UAF Main Library",
  description: "Research and publication support services, University of Agriculture Faisalabad.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
