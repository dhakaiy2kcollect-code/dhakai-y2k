export const instant = false;
import CategoryCarousel from "@/components/CategoryCarousel";
import ProductCarousel from "@/components/ProductCarousel";
import Link from "next/link";
import { getProducts, getCategories, getSettings } from "@/lib/products";
import { connection } from "next/server";

export default async function Home() {
  await connection();

  const allProducts = await getProducts();
  const allCategories = await getCategories();
  const settings = await getSettings();

  const featuredCategories = allCategories.filter(c => c.show_on_home);
  const heroSubtext = settings["hero_subtext"] || "uniqueholic";

  return (
    <div className="min-h-screen overflow-hidden pt-0">
      
      {/* HERO SECTION */}
      <section className="relative h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-red-glow/10 blur-[150px] rounded-full"></div>
          <div className="absolute w-[220vw] h-[220vw] md:w-[120vw] md:h-[120vw] lg:w-[100vw] lg:h-[100vw] max-w-none opacity-40 mix-blend-screen animate-float-spider flex items-center justify-center">
            <img src="/spider-bg.png" alt="Y2K Spider Background" className="w-full h-full object-contain" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/40 to-bg"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_#0a0a0a_70%)]"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center mt-10">
          <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] tracking-widest text-offwhite drop-shadow-2xl">
            dhakai<span className="text-red-glow drop-shadow-[0_0_30px_rgba(220,20,60,0.8)]">.Y2K</span>
          </h1>
          <p className="mt-4 md:mt-6 text-gray-300 tracking-[0.4em] uppercase text-xs md:text-sm">
            {heroSubtext}
          </p>
          <Link href="/shop" className="mt-10 border border-red-glow px-10 py-3 font-display tracking-widest text-red-glow hover:bg-red-glow hover:text-offwhite transition-all hover:shadow-[0_0_20px_rgba(220,20,60,0.6)] bg-black/30 backdrop-blur-sm">
            SHOP NOW
          </Link>
        </div>
      </section>

      {/* CATEGORY CAROUSEL */}
      {allCategories.length > 0 && (
        <CategoryCarousel categories={allCategories} />
      )}

      {/* CATEGORY WISE PRODUCTS */}
      {allProducts.length > 0 && (
        <div className="relative z-10 bg-bg">
          {featuredCategories.map((category) => {
            const categoryProducts = allProducts
              .filter((p) => p.category.toLowerCase() === category.name.toLowerCase())
              .slice(0, 5); 

            if (categoryProducts.length === 0) return null;

            return (
              <ProductCarousel 
                key={category.id}
                products={categoryProducts}
                title={category.name.toUpperCase()}
                titleHighlight="COLLECTION"
                categoryId={category.name.toLowerCase()}
              />
            );
          })}
        </div>
      )}

    </div>
  );
}