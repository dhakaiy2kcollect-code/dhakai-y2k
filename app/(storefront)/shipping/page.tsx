import Link from "next/link";

export default function ShippingPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-16 bg-bg">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-red-glow text-sm tracking-widest uppercase mb-8 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="font-display text-5xl md:text-7xl text-offwhite mb-8">
          SHIPPING & <span className="text-red-glow">DELIVERY</span>
        </h1>

        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>
            In-stock products are shipped within 24 hours. Delivery times may vary depending on the logistics partner or customer location.
          </p>
          
          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">DELIVERY TIMES</h2>
            <ul className="space-y-2">
              <li>• Inside Dhaka: 1–2 business days</li>
              <li>• Outside Dhaka: 2–3 business days</li>
            </ul>
          </div>

          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">PROCESSING TIME</h2>
            <p>
              Orders are processed and dispatched within 24 hours. You will receive a confirmation call before shipment.
            </p>
          </div>

          <div className="border border-red-main/30 p-6 bg-red-main/5">
            <p className="text-red-glow text-sm">
              Note: Delivery times may occasionally be delayed due to logistics partners or customer location.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}