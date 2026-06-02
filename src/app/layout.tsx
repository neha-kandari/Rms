import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { BomProvider } from "@/lib/bom-store";
import { HelpProvider } from "@/lib/help-store";
import { BomFloatingCart } from "@/components/BomFloatingCart";
import { BomDrawer } from "@/components/BomDrawer";
import { HelpFloatingButton } from "@/components/HelpFloatingButton";
import { HelpDrawer } from "@/components/HelpDrawer";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Immersive Hub — Knowledge Center",
  description:
    "Touch-enabled material discovery for the Knowledge Center Immersive Hub.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0c0c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-[#F5F2FA] text-[#1F1F1F] antialiased">
        <BomProvider>
          <HelpProvider>
            {children}
            <BomFloatingCart />
            <BomDrawer />
            <HelpFloatingButton />
            <HelpDrawer />
          </HelpProvider>
        </BomProvider>
      </body>
    </html>
  );
}
