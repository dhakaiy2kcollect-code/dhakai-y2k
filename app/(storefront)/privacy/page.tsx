import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-16 bg-bg">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-red-glow text-sm tracking-widest uppercase mb-8 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="font-display text-5xl md:text-7xl text-offwhite mb-8">
          PRIVACY <span className="text-red-glow">POLICY</span>
        </h1>

        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>At dhakai.Y2K, we respect your privacy and are committed to protecting your personal data.</p>
          
          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">INFORMATION WE COLLECT</h2>
            <p>We collect your name, phone number, email, and delivery address when you place an order.</p>
          </div>

          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">HOW WE USE YOUR DATA</h2>
            <p>Your data is used solely for order processing and delivery. We never sell your information to third parties.</p>
          </div>

          <div className="border border-gray-800 p-6 bg-surface/20">
            <h2 className="font-display text-xl text-offwhite mb-4">SECURITY</h2>
            <p>We use industry-standard encryption and secure payment methods to keep your information safe.</p>
          </div>
        </div>
      </div>
    </div>
  );
}