import ProductForm from "@/components/admin/ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div>
      <h1 className="font-display text-4xl text-offwhite mb-8">EDIT <span className="text-red-glow">PRODUCT</span></h1>
      <ProductForm productId={id} />
    </div>
  );
}