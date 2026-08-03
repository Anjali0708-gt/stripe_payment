"use client";

import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../Redux/slice/cartSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CartPage() {
  const router=useRouter();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
    0
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Your Cart</h1>
          <p className="text-sm text-gray-600">
            {cartItems.length === 0
              ? "No items in your cart yet."
              : `${cartItems.length} item${cartItems.length === 1 ? "" : "s"}`}
          </p>
        </div>
        <Link href="/" className="text-blue-600 hover:underline">
          Continue Shopping
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded border bg-white p-6 text-center text-gray-700">
          Your cart is empty.
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => {
            const itemId = item.id || item._id;
            return (
              <div key={itemId} className="rounded border bg-white p-4">
                <div className="flex items-start gap-4">
                  <img
                    src={item.image}
                    alt={item.name || item.title}
                    className="h-24 w-24 object-contain"
                  />
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">
                      {item.name || item.title}
                    </h2>
                    <p className="text-sm text-gray-600">₹{item.price}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        className="rounded border px-3 py-1"
                        onClick={() => dispatch(decreaseQuantity(itemId))}
                      >
                        -
                      </button>
                      <span className="min-w-[32px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="rounded border px-3 py-1"
                        onClick={() => dispatch(addToCart(item))}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="ml-auto text-red-600 hover:underline"
                        onClick={() => dispatch(removeFromCart(itemId))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="rounded border bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-bold">₹{totalPrice}</span>
            </div>
            <button
              type="button"
              className="mt-4 w-full rounded bg-red-600 px-4 py-2 text-white"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
             <button
              type="button"
              className="mt-4 w-full rounded bg-red-600 px-4 py-2 text-white"
              onClick={() => router.push("/payment")}
            >
              pay now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
