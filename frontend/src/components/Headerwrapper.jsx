"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";

export default function HeaderWrapper() {
  const pathname = usePathname();

  const hideHeaderOn = ["/login", "/signup"];

  if (hideHeaderOn.includes(pathname)) {
    return null;
  }

  return <Header />;
}