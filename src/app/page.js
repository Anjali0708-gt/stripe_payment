import Navbar from "./Component/Navbar";
import ProductCard from "./Component/ProductCard";

async function getProducts() {
  try {
    const res = await fetch("http://localhost:5000/api/product");
    if (!res.ok) {
      console.error("Failed to fetch products:", res.status, res.statusText);
      return { products: [] };
    }

    const data = await res.json();
    return { products: Array.isArray(data.products) ? data.products : [] };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { products: [] };
  }
}

export default async function Home() {
  const data = await getProducts();

  return (
    <>
      <Navbar />
      <ProductCard products={data.products} />
    </>
  );
}