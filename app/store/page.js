import SearchBar from "./SearchBar";

export default async function StorePage() {
  const response = await fetch("https://fakestoreapi.com/products");

  if (!response.ok) {
    return <p>Could not load products. Please try again later.</p>;
  }

  const products = await response.json();

  return (
    <main style={{ maxWidth: "800px", margin: "60px auto", padding: "20px" }}>
      <h1>Store</h1>
      <SearchBar products={products} />
    </main>
  );
}