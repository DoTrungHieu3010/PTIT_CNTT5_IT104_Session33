import ProductsList from "./ProductsList";
import CartTable from "./CartTable";

export default function ShoppingCart() {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-6">Shopping Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProductsList />
        <CartTable />
      </div>
    </div>
  );
}
