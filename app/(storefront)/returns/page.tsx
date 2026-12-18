import Link from "next/link";

export default function ReturnsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-16 bg-bg">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-red-glow text-sm tracking-widest uppercase mb-8 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="font-display text-5xl md:text-7xl text-offwhite mb-8">
          RETURNS & <span className="text-red-glow">EXCHANGES</span>
        </h1>

        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>
            Returns are only accepted if we accidentally send you the wrong product, or if the product is damaged by the logistics partner.
          </p>
          
          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">RETURN POLICY</h2>
            <p>
              If we send the wrong product or it arrives damaged, we will send you a new product. Once you have received the parcel, requests for change or return are not possible.
            </p>
          </div>

          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">PRE-ORDERS</h2>
            <p>
              Pre-order products cannot be refunded later. You must receive the product.
            </p>
          </div>

          <div className="border border-red-main/30 p-6 bg-red-main/5">
            <p className="text-red-glow text-sm">
              Note: Please check your order carefully before confirming. Pre-order payments are non-refundable.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}