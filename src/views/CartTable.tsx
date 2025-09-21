import { useSelector, useDispatch } from "react-redux";
import { RootState, removeFromCart, updateQuantity } from "../store/store";

export default function CartTable() {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="border rounded-lg shadow bg-white">
      <div className="bg-red-100 text-gray-800 px-4 py-2 rounded-t-lg font-semibold">
        Your Cart
      </div>

      <table className="w-full text-sm border-b text-center">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="p-2">STT</th>
            <th className="p-2">Name</th>
            <th className="p-2">Price</th>
            <th className="p-2">Quantity</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-4 text-gray-500">
                <b>Empty product in your cart</b>
              </td>
            </tr>
          ) : (
            cart.map((item, index) => (
              <tr key={item.id} className="border-b">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{item.name}</td>
                <td className="p-2">{item.price} USD</td>
                <td className="p-2">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: Math.max(1, Number(e.target.value)),
                        })
                      )
                    }
                    className="w-16 border rounded text-center"
                  />
                </td>
                <td className="p-2">
                  <button className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
