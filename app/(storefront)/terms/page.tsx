import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-16 bg-bg">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-red-glow text-sm tracking-widest uppercase mb-8 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="font-display text-5xl md:text-7xl text-offwhite mb-8">
          TERMS OF <span className="text-red-glow">SERVICE</span>
        </h1>

        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>By using our website, you agree to the following terms and conditions.</p>
          
          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">ORDERS</h2>
            <p>All orders are subject to availability. We reserve the right to cancel any order if the item is out of stock.</p>
          </div>

          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">PRICING</h2>
            <p>All prices are in BDT (৳) and are inclusive of applicable taxes.</p>
          </div>

          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">LIABILITY</h2>
            <p>dhakai.Y2K is not liable for any indirect damages arising from the use of our products or website.</p>
          </div>
        </div>
      </div>
    </div>
  );
}