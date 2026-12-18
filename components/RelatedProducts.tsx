import ProductCard from "./ProductCard";
import { Product } from "@/lib/products"; // update koro

export default function RelatedProducts({ products, currentId }: { products: Product[], currentId: string }) {
  const related = products.filter(p => p.id !== currentId).slice(0, 4);
  if (related.length === 0) return null;

  return (
    <div className="mt-24 pt-12 border-t border-red-main/20">
      <h2 className="font-display text-3xl md:text-4xl text-offwhite mb-8">YOU MIGHT ALSO <span className="text-red-glow">LIKE</span></h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
        {related.map((p) => (<ProductCard key={p.id} product={p} />))}
      </div>
    </div>
  );
}