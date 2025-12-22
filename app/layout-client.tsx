"use client";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { MainPageContextProvider } from "@/components/main-page-context";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export default function LayoutClient({children}: { children: ReactNode }) {
  const pathname = usePathname();
  const headerSpecialOffer = pathname === "/" || pathname.startsWith("/blugs");
  const headerDescription = !pathname.startsWith("/blugs");
  return (
    <MainPageContextProvider>
      <Header 
        specialOffer={headerSpecialOffer}
        description={headerDescription} />
      {children}
      <Footer />
    </MainPageContextProvider>
  )
}