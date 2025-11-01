import Image from "next/image";
import HomePage from "@/components/ui/HomePage";
import {fetchProducts} from "../utils/fetchData"

export default async function Home() {
  const products = await fetchProducts()
  return (
    <div className="homePage">
     <HomePage data={products}/>
    </div>
  );
}
