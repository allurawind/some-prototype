import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const alliance = localFont({
  src: [
    {
      path: "../../public/font/Alliance-No2-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/font/Alliance-No2-Light.otf",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-alliance",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SoMe",
  description: "Mobile-first social commerce app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={alliance.variable}>
      <body className="flex h-screen items-center justify-center overflow-hidden bg-[#0A0A0F]">
        <div className="relative h-[852px] w-[393px] overflow-hidden bg-[#0A0A0A] text-white shadow-2xl">
          {children}
        </div>
      </body>
    </html>
  );
}
