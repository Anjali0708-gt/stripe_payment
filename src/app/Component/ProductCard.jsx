"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/slice/cartSlice";

export default function ProductCard({ products }) {
  const dispatch = useDispatch();

  if (!products) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {products.map((p) => (
        <div key={p._id} className="border p-4 rounded">
          <img
            src={p.image}
            alt={p.name}
            className="h-48 w-full object-contain"
          />

          <h2 className="mt-2 font-semibold">{p.name}</h2>

          <p>{p.description}</p>

          <p className="mt-1 font-bold">₹{p.price}</p>

          <button
            className="mt-3 bg-blue-600 text-white px-3 py-1 rounded"
            onClick={() => dispatch(addToCart({ ...p, id: p.id || p._id }))}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}