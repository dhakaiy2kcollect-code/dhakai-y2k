import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import Toast from "@/components/Toast";
import PageTransition from "@/components/PageTransition";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Suspense } from "react";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-20 md:h-24 w-full bg-transparent fixed top-0 z-50"></div>}>
        <Navbar />
      </Suspense>

      <main className="flex-grow">
        <PageTransition>{children}</PageTransition>
      </main>

      <Footer />
      <Toast />
      <CartDrawer />
      <WhatsAppButton />
    </>
  );
}