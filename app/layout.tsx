import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tastii Foods and Beverages Ltd | Mixed Spices, Curry Powder & Thyme",
  description:
    "Tastii Foods and Beverages Ltd is a Nigerian spice brand from Kano. Discover Tastii Mixed Spices, Curry Powder and Thyme: naturally Tastii, every time.",
};

export const viewport: Viewport = {
  themeColor: "#d91e18",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
