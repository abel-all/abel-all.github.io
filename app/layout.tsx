import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const productSansBold = localFont({
  src: "./fonts/ProductSans-Bold.ttf",
  variable: "--font-product-sans-bold",
  weight: "700",
});
const productSansMedium = localFont({
  src: "./fonts/ProductSans-Medium.ttf",
  variable: "--font-product-sans-medium",
  weight: "500",
});
const productSansRegular = localFont({
  src: "./fonts/ProductSans-Regular.ttf",
  variable: "--font-product-sans-regular",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Abdessamad El Allali",
  description: "A Fullstack Web Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${productSansBold.variable} ${productSansMedium.variable} ${productSansRegular.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
