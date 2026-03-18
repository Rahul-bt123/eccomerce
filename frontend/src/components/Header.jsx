"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function Header() {
  const items = useSelector((state) => state.cart.items);
  const totalQty = items.reduce((acc, item) => acc + item.quantity, 0);
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/logout", {
      method: "POST",
    });
    Cookies.remove("username");
    setUsername("");
    router.push("/login");
    router.refresh();
  };

  useEffect(() => {
    const name = Cookies.get("username");
    setUsername(name || "");
    console.log(name, "username");
  }, []);

  return (
    <>
      {username && (
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center py-4">
            <Link href="/" className="text-xl font-bold">
              MyStore
            </Link>

            <nav className="flex gap-6 items-center">
              <Link href="/">Home</Link>
              <Link href="/categories">Categories</Link>
            </nav>

            <div className="flex gap-4 items-center">
              <Link href="/cart" className="relative">
                <ShoppingCart className="w-6 h-6" />
                {totalQty > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {totalQty}
                  </span>
                )}
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" className="rounded-full">
                    <Avatar className="flex justify-center items-center">
                      {username ? username[0].toUpperCase() : "U"}
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-32">
                  <DropdownMenuGroup>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Billing</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
      )}
    </>
  );
}