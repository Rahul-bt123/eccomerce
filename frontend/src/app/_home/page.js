import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    redirect("/login");
  }

  //   let data = null;
  const res = await fetch("https://dummyjson.com/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`products not found ${res.status}`);
  }

  const data = await res.json();

  //   if (!data.products) {
  //     return <div className="text-center font-bold text-2xl text-black">No data found</div>
  //   }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="p-6 grid grid-cols-4 gap-5">
        {data?.products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
