"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

  return (
    <header className="border-b p-4 bg-white relative">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">My Store</h1>
        <Link
          href="/Cart"
          className="relative px-3 py-2 bg-blue-600 text-white rounded"
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
