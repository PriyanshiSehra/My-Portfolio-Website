"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import CustomCursor from "@/components/layout/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/layout/Preloader";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loaded, setLoaded] = useState(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("preloaded") === "1";
    }
    return false;
  });

  return (
    <SmoothScrollProvider>
      <CustomCursor />

      <AnimatePresence>
        {!loaded && (
          <Preloader
            onComplete={() => {
              sessionStorage.setItem("preloaded", "1");
              setLoaded(true);
            }}
          />
        )}
      </AnimatePresence>

      {loaded && (
        <>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </>
      )}
    </SmoothScrollProvider>
  );
}
