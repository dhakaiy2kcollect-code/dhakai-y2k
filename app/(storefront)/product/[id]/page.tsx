import { getProductById, getProducts } from "@/lib/products-server";
import Link from "next/link";
import { notFound } from "next/navigation";
import RelatedProducts from "@/components/RelatedProducts";
import ProductImageCarousel from "@/components/ProductImageCarousel";
import ProductActions from "@/components/ProductActions";

export const instant = false;

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const product = await getProductById(id);
  if (!product) notFound();

  const allProducts = await getProducts();
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const onSale = product.old_price && product.old_price > product.price;
  const isOutOfStock = product.stock_status === "outofstock" || product.stock === 0;
  const isPrebooking = product.stock_status === "prebooking";
  const isLimited = product.stock_status === "limited";

  return (
    <div className="relative min-h-screen pt-20 pb-20 px-6 md:px-16 bg-bg overflow-hidden">
      
      {/* Premium Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[500px] bg-red-main/10 blur-[150px] rounded-full"></div>
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0a0a0a_90%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <Link href="/shop" className="inline-flex items-center gap-2 text-gray-400 hover:text-red-glow transition text-sm tracking-widest uppercase mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
          
          <div className="w-full">
            <ProductImageCarousel 
              images={product.images || []} 
              productName={product.name} 
              isOutOfStock={isOutOfStock} 
            />
          </div>

          <div className="flex flex-col justify-center">
            
            <span className="text-gray-500 text-xs font-bold tracking-[0.3em] uppercase mb-3 block">
              {product.category}
            </span>

            <h1 className="font-display text-4xl md:text-6xl text-offwhite leading-tight mb-6">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl md:text-4xl text-red-glow font-display drop-shadow-[0_0_15px_rgba(220,20,60,0.4)]">৳ {product.price}</span>
              {onSale && (
                <span className="text-xl text-gray-500 line-through font-display">৳ {product.old_price}</span>
              )}
            </div>

            {/* Stock Status Indicator */}
            <div className="mb-8 border-y border-gray-800 py-4">
              {isOutOfStock ? (
                <span className="text-red-500 text-sm font-bold tracking-wider">OUT OF STOCK</span>
              ) : isPrebooking ? (
                <span className="text-blue-400 text-sm font-bold tracking-wider">PRE BOOKING (2 WEEKS)</span>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                  <span className="text-yellow-400 text-sm font-bold tracking-wider">LIMITED STOCK</span>
                </div>
              )}
            </div>

            {/* Color Selector + Add to Cart */}
            <ProductActions product={product} isOutOfStock={isOutOfStock} />

            {/* Description */}
            <p className="text-gray-400 mb-8 leading-relaxed mt-6">
              {product.description || "No description available for this product."}
            </p>

            {/* Details */}
            {product.details && product.details.length > 0 && (
              <div className="bg-surface/20 p-6 border border-gray-800 rounded-lg">
                <h3 className="text-offwhite font-display tracking-widest mb-4 text-sm">PRODUCT DETAILS</h3>
                <ul className="text-gray-400 text-sm space-y-3">
                  {product.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-red-glow rounded-full mt-1.5 shrink-0"></span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <RelatedProducts products={relatedProducts} currentId={product.id} />
          </div>
        )}
      </div>
    </div>
  );
}