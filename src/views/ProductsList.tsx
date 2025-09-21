import { useSelector, useDispatch } from "react-redux";
import { RootState, addToCart } from "../store/store";

export default function ProductsList() {
  const products = useSelector((state: RootState) => state.products.list);
  const dispatch = useDispatch();

  return (
    <div className="border rounded-lg shadow bg-white">
      <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg font-semibold">
        List Products
      </div>

      <div className="divide-y">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-4 p-4">
            <img
              src={p.image}
              alt={p.name}
              className="w-24 h-20 rounded object-cover"
            />
            <div className="flex-1">
              <h2 className="font-bold text-lg">{p.name}</h2>
              <p className="text-sm text-gray-600">{p.description}</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="bg-orange-500 text-white px-2 py-1 rounded text-sm mb-2">
                {p.price} USD
              </span>
              <input
                type="number"
                defaultValue={p.quantity}
                className="w-16 border rounded text-center mb-2"
                min={1}
              />
              <button
                className="bg-green-500 text-white px-2 py-1 rounded"
                onClick={() =>
                  dispatch(addToCart({ id: p.id, name: p.name, price: p.price, quantity: 1 }))
                }
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
