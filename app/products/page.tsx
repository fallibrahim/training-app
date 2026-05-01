export default function ProductsPage() {
  const products = ["Laptop", "Phone", "Tablet"];

  return (
    <div>
      <h1>Liste de produits</h1>
      <ul>
        {products.map((product, index) => (
          <li key={index}>{product}</li>
        ))}
      </ul>
    </div>
  );
}