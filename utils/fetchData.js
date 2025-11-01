export async function fetchProducts(category = "") {
  const baseUrl = "https://fakestoreapi.com/products";
  const url = category ? `${baseUrl}/category/${category}` : baseUrl;

  const res = await fetch(url, { cache: "no-store" }); // SSR fresh data
  if (!res.ok) throw new Error("Failed to fetch products");

  return res.json();
}
