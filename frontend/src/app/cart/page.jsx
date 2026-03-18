"use client";

import { useSelector, useDispatch } from "react-redux";
import Image from "next/image";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "@/redux/slices/cartSlice";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const ClearCartClick = () => {
    dispatch(clearCart());
  };

  return (
    <div className="container max-w-4xl py-10">
      {items.length > 0 && (
        <div className=" flex justify-between gap-4">
          <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
          <div className="">
            <Button
              className="bg-emerald-900 cursor-pointer"
              onClick={ClearCartClick}
            >
              Clear Cart
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {items.length > 0 &&
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-6 p-5 border rounded-xl shadow-sm hover:shadow-md transition"
            >
              {/* Product Image */}
              <div className="w-24 h-24 relative">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p className="text-gray-500">${item.price}</p>
              </div>

              {/* Quantity Controller */}
              <div className="flex items-center border rounded-lg overflow-hidden">
                <Button
                  className="px-3 py-1 bg-transparent cursor-pointer text-black hover:bg-gray-100"
                  onClick={() => dispatch(decreaseQty(item.id))}
                >
                  -
                </Button>

                <span className="px-4">{item.quantity}</span>

                <Button
                  className="px-3  bg-transparent cursor-pointer text-black py-1 hover:bg-gray-100"
                  onClick={() => dispatch(increaseQty({ id: item.id }))}
                >
                  +
                </Button>
              </div>

              {/* Item Total */}
              <div className="font-semibold text-lg w-24 text-right">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              {/* Remove Button */}
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        {items.length === 0 && (
            <>

          <div className="container py-20 text-center">
            <h2 className="text-2xl font-semibold mb-4">Your Cart is Empty</h2>
            <p className="text-gray-500">Add some products to your cart</p>
            <Link className="py-4 px-8 bg-mauve-500 block max-w-fit mx-auto mt-5 text-white font-bold rounded-2xl " href={"/"}>Back to Shop</Link>
          </div>
            </>
        )}
      </div>

      {/* Cart Summary */}
      {items.length > 0 && (
        <div className="mt-10 border-t pt-6 flex justify-end">
          <div className="text-right">
            <p className="text-gray-500">Subtotal</p>
            <p className="text-2xl font-bold">${Number(total).toFixed(2)}</p>
          </div>
        </div>
      )}


    </div>
  );
}
