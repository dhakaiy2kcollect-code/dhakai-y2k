"use client";

import dynamic from "next/dynamic";

const CheckoutContent = dynamic(() => import("./CheckoutContent"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-bg pt-32 text-center text-gray-400">
      Loading Checkout...
    </div>
  ),
});

export default function CheckoutPage() {
  return <CheckoutContent />;
}