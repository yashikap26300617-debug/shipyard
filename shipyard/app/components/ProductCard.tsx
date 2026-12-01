import Link from "next/link";
import {Product} from "../data/products"

type ProductCardProps = {
    product : Product;
};


export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div>
        <img src={product.image} alt={product.name} />
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p>₹{product.price}</p>
      </div>
    </Link>
  );
}

    