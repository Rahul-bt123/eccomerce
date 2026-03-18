"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { addToCart , decreaseQty , increaseQty , removeFromCart } from "@/redux/slices/cartSlice";
import { useSelector } from "react-redux";
import { Trash2 } from "lucide-react";


export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const cartItem = items.find((i) => i.id === product.id);
const quantity = cartItem?.quantity || 0;
  return (
    <Card className="hover:shadow-lg transition">
      <CardHeader>
        <CardTitle className="text-lg">{product.title}</CardTitle>
      </CardHeader>

      <CardContent>
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={300}
          height={200}
          className="w-full h-40 object-cover rounded"
        />
        <p className="mt-2 text-sm text-gray-600">
          {product.description.slice(0, 60)}...
        </p>

        <div className="mt-2 font-bold">₹ {product.price}</div>
        <div className="flex gap-4 mt-4">
          {quantity === 0 ? (
            <Button
              className=""
              onClick={() => dispatch(addToCart(product))}
            >
              Add to Cart
            </Button>
          ) : (
            <div className="flex items-center border rounded-full px-2 py-1 w-fit gap-3">
              <Button
                onClick={() => dispatch(decreaseQty(product.id))}
                className="text-lg bg-transparent text-black font-bold"
              >
                {quantity === 1 ? <Trash2 size={16} /> : "-"}
              </Button>

              <span className="font-semibold">{quantity}</span>

              <Button
                onClick={() => dispatch(increaseQty({ id: product.id }))}
                className="text-lg bg-transparent text-black font-bold"
              >
                +
              </Button>
            </div>
          )}

          <Button className="bg-blue-500 cursor-pointer">View Product</Button>
        </div>
      </CardContent>
    </Card>
  );
}
