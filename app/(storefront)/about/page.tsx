import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-16 bg-bg flex flex-col items-center justify-center text-center">
      
      {/* Header */}
      <div className="mb-16">
        <h1 className="font-display text-5xl md:text-7xl text-offwhite">
          ABOUT <span className="text-red-glow">US</span>
        </h1>
      </div>

      {/* Main Statement */}
      <div className="max-w-4xl mx-auto mb-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] md:w-[40vw] h-[80vw] md:h-[40vw] bg-red-glow/10 blur-[120px] rounded-full pointer-events-none"></div>
        <h2 className="relative z-10 font-display text-4xl md:text-6xl lg:text-7xl leading-tight text-offwhite">
          NOT JUST ACCESSORIES. <br />
          <span className="text-red-glow drop-shadow-[0_0_15px_rgba(220,20,60,0.5)]">IT'S A STATEMENT.</span>
        </h2>
      </div>

      {/* Story (Notun text bosano hoyeche) */}
      <div className="max-w-3xl mx-auto text-gray-400 leading-relaxed space-y-8 text-lg md:text-xl">
        <p>
          <strong className="text-offwhite font-display tracking-wide text-2xl md:text-3xl block mb-2">DHAKAI.Y2K</strong> 
          is a Y2K-themed brand which aims to take the fashion cult of Bangladesh to the next level.
        </p>
        
        <p>
          We carefully select quality materials for each piece, balancing design, durability, and accessibility.
        </p>

        {/* Location & Shipping Info Box */}
        <div className="mt-12 p-6 md:p-8 border border-red-main/30 bg-surface/50 backdrop-blur-sm inline-block text-left">
          <p className="flex items-center gap-3 mb-3">
            <span className="w-2 h-2 bg-red-glow rounded-full"></span>
            <span className="text-offwhite font-display tracking-widest text-sm">BASED IN DHAKA, BANGLADESH</span>
          </p>
          <p className="flex items-center gap-3">
            <span className="w-2 h-2 bg-red-glow rounded-full"></span>
            <span className="text-offwhite font-display tracking-widest text-sm">SHIPPING ACROSS BANGLADESH</span>
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-20">
        <Link href="/shop" className="inline-block border border-red-glow px-10 py-3 font-display tracking-widest text-red-glow hover:bg-red-glow hover:text-offwhite transition-all hover:shadow-[0_0_20px_rgba(220,20,60,0.6)]">
          SHOP THE COLLECTION
        </Link>
      </div>

    </div>
  );
}