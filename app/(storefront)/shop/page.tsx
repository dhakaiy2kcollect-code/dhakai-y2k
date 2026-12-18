import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import Link from "next/link";
import { getProducts, getCategories } from "@/lib/products-server";
import { Suspense } from "react";

const ITEMS_PER_PAGE = 8;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string; q?: string }>;
}) {
  const { category, page, q } = await searchParams;

  const categoryFilter = category || "all";
  const currentPage = Number(page) || 1;
  const searchQuery = q || "";

  const allProducts = await getProducts();
  const allCategories = await getCategories();

  // Case-insensitive & trimmed category filter
  let filteredProducts = categoryFilter === "all"
    ? allProducts
    : allProducts.filter(
        (p) =>
          p.category.trim().toLowerCase() === categoryFilter.trim().toLowerCase()
      );

  if (searchQuery) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  const getPageUrl = (pageNumber: number) => {
    let url = `/shop?page=${pageNumber}`;
    if (categoryFilter !== "all") url += `&category=${categoryFilter}`;
    if (searchQuery) url += `&q=${searchQuery}`;
    return url;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden pt-32 pb-20 px-6 md:px-16 bg-bg">
      
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[500px] bg-red-main/10 blur-[150px] rounded-full"></div>
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0a0a0a_90%)]"></div>
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-gray-800 pb-8">
          <div>
            <h1 className="font-display text-5xl md:text-7xl text-offwhite">
              THE <span className="text-red-glow drop-shadow-[0_0_15px_rgba(220,20,60,0.4)]">COLLECTION</span>
            </h1>
            <p className="text-gray-400 mt-4 tracking-widest uppercase text-xs md:text-sm">
              {filteredProducts.length} Items Found
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>

          <Suspense fallback={<div className="h-12 w-full md:w-80 bg-surface/50 border border-gray-700 animate-pulse" />}>
            <SearchBar />
          </Suspense>
        </div>

        {/* Dynamic Category Filter */}
        <div className="flex overflow-x-auto gap-3 mb-10 pb-4 scrollbar-hide">
          <Link
            href={`/shop${searchQuery ? `?q=${searchQuery}` : ""}`}
            className={`shrink-0 px-6 py-2 border font-display tracking-widest text-sm transition-all ${
              categoryFilter.toLowerCase() === "all"
                ? "bg-red-glow text-offwhite border-red-glow shadow-[0_0_15px_rgba(220,20,60,0.3)]"
                : "border-gray-700 text-gray-400 hover:border-red-glow hover:text-red-glow"
            }`}
          >
            ALL
          </Link>
          {allCategories.map((cat) => {
            const isActive =
              categoryFilter.trim().toLowerCase() === cat.name.trim().toLowerCase();
            return (
              <Link
                key={cat.id}
                href={`/shop?category=${encodeURIComponent(cat.name.toLowerCase())}${searchQuery ? `&q=${searchQuery}` : ""}`}
                className={`shrink-0 px-6 py-2 border font-display tracking-widest text-sm transition-all ${
                  isActive
                    ? "bg-red-glow text-offwhite border-red-glow shadow-[0_0_15px_rgba(220,20,60,0.3)]"
                    : "border-gray-700 text-gray-400 hover:border-red-glow hover:text-red-glow"
                }`}
              >
                {cat.name.toUpperCase()}
              </Link>
            );
          })}
        </div>

        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {paginatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="font-display text-3xl text-gray-500 mb-4">NO PRODUCTS FOUND</h2>
            <p className="text-gray-400 mb-8">Try a different search term or category.</p>
            <Link href="/shop" className="border border-red-glow text-red-glow px-8 py-3 font-display tracking-widest hover:bg-red-glow hover:text-offwhite transition-all">
              CLEAR FILTERS
            </Link>
          </div>
        )}

        {totalPages >= 1 && filteredProducts.length > 0 && (
          <div className="flex items-center justify-center gap-2 md:gap-4 mt-16">
            {totalPages > 1 && currentPage > 1 && (
              <Link href={getPageUrl(currentPage - 1)} className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-gray-700 text-gray-400 hover:border-red-glow hover:text-red-glow transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </Link>
            )}

            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNumber = i + 1;
              const isActive = currentPage === pageNumber;
              return (
                <Link
                  key={pageNumber}
                  href={getPageUrl(pageNumber)}
                  className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center font-display tracking-widest transition-all ${
                    isActive
                      ? "bg-red-glow text-offwhite border border-red-glow shadow-[0_0_15px_rgba(220,20,60,0.3)]"
                      : "border border-gray-700 text-gray-400 hover:border-red-glow hover:text-red-glow"
                  }`}
                >
                  {pageNumber}
                </Link>
              );
            })}

            {totalPages > 1 && currentPage < totalPages && (
              <Link href={getPageUrl(currentPage + 1)} className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-gray-700 text-gray-400 hover:border-red-glow hover:text-red-glow transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}