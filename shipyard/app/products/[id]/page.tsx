
import { getProduct, products } from "../../data/products";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export default async function ProductDetails({ params }: Props) {
  const { id } = await params;

  const product = getProduct(Number(id));

  if (!product) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">
        {product.name}
      </h1>

      <p className="text-lg mb-2">
        Price: ₹{product.price}
      </p>

      <p className="mb-2">
        Category: {product.category}
      </p>

      <p>
        {product.description}
      </p>
    </main>
  );
}
