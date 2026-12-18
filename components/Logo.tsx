import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="group flex items-center">
      {/* 
        Ekhane height onek boro kore dilam: h-16 (mobile), md:h-24 (desktop)
        Tumi chaile h-32 porjonto barate paro!
      */}
      <img
        src="/logo.png" 
        alt="dhakai.Y2K"
        className="h-16 md:h-24 w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_20px_rgba(220,20,60,0.9)]"
      />
    </Link>
  );
}