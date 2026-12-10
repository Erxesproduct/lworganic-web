import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LW Organic — Гар хийцийн лаа, бэлэг дурсгалын урлан",
    template: "%s | LW Organic",
  },
  description:
    "LW Organic DIY House — Гар хийцийн тансаг лаан цэцгийн баглаа, хэлбэртэй анхилуун лаа, бэлгийн багц, декор сувинер болон ванны сет. Улаанбаатар ба орон нутгийн хүргэлттэй.",
  keywords: [
    "LW Organic",
    "lworganic.mn",
    "гар хийцийн лаа",
    "лаан цэцгийн баглаа",
    "бэлгийн багц",
    "бэлэг дурсгал",
    "сувинер",
    "анхилуун лаа",
  ],
};

export const viewport: Viewport = {
  themeColor: "#23101B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#D4A44C]/35 selection:text-[#23101B]">
        <StoreProvider>
          <Header />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <CartDrawer />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
