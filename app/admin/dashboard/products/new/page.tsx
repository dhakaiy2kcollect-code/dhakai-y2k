import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-display text-4xl text-offwhite mb-8">ADD <span className="text-red-glow">PRODUCT</span></h1>
      <ProductForm />
    </div>
  );
}