
export default function ShoppingCart() {
    return (
        <div className="bg-gray-100 min-h-screen p-6">
            <h1 className="text-4xl font-bold mb-6">Shopping Cart</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border rounded-lg shadow bg-white">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg font-semibold">
                        List Products
                    </div>

                    <div className="divide-y">
                        <div className="flex items-center gap-4 p-4">
                            <img
                                src="https://tse2.mm.bing.net/th/id/OIP.hpEKXkSCd4PntL1h6xsO7AHaGo?pid=Api&P=0&h=180"
                                alt="Pizza"
                                className="w-24 h-20 rounded object-cover"
                            />
                            <div className="flex-1">
                                <h2 className="font-bold text-lg">Pizza</h2>
                                <p className="text-sm text-gray-600">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                                </p>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="bg-orange-500 text-white px-2 py-1 rounded text-sm mb-2">
                                    30 USD
                                </span>
                                <input
                                    type="number"
                                    defaultValue={4}
                                    className="w-16 border rounded text-center"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4">
                            <img
                                src="https://tse3.mm.bing.net/th/id/OIP.wEWZ8F5fMOb8abO3pmoQ1wHaFE?pid=Api&P=0&h=180"
                                alt="Hamburger"
                                className="w-24 h-20 rounded object-cover"
                            />
                            <div className="flex-1">
                                <h2 className="font-bold text-lg">Hamburger</h2>
                                <p className="text-sm text-gray-600">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                                </p>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="bg-orange-500 text-white px-2 py-1 rounded text-sm mb-2">
                                    15 USD
                                </span>
                                <input
                                    type="number"
                                    defaultValue={1}
                                    className="w-16 border rounded text-center"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4">
                            <img
                                src="https://tse1.mm.bing.net/th/id/OIP.YXUz1h5SaxrfL336OmhtIQHaHa?pid=Api&P=0&h=180"
                                alt="Bread"
                                className="w-24 h-20 rounded object-cover"
                            />
                            <div className="flex-1">
                                <h2 className="font-bold text-lg">Bread</h2>
                                <p className="text-sm text-gray-600">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                                </p>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="bg-orange-500 text-white px-2 py-1 rounded text-sm mb-2">
                                    20 USD
                                </span>
                                <input
                                    type="number"
                                    defaultValue={1}
                                    className="w-16 border rounded text-center"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4">
                            <img
                                src="https://tse1.mm.bing.net/th/id/OIP.0nlqX3vR0-zHKXDEL02AgAAAAA?pid=Api&P=0&h=180"
                                alt="Cake"
                                className="w-24 h-20 rounded object-cover"
                            />
                            <div className="flex-1">
                                <h2 className="font-bold text-lg">Cake</h2>
                                <p className="text-sm text-gray-600">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                                </p>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="bg-orange-500 text-white px-2 py-1 rounded text-sm mb-2">
                                    10 USD
                                </span>
                                <input
                                    type="number"
                                    defaultValue={1}
                                    className="w-16 border rounded text-center"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Your Cart */}
                <div>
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
                                <tr className="border-b">
                                    <td className="p-2">1</td>
                                    <td className="p-2">Cake</td>
                                    <td className="p-2">10 USD</td>
                                    <td className="p-2">15</td>
                                    <td className="p-2">
                                        <button className="bg-sky-500 text-white px-2 py-1 rounded mr-1">
                                            Update
                                        </button>
                                        <button className="bg-red-500 text-white px-2 py-1 rounded">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="p-2">2</td>
                                    <td className="p-2">Hamburger</td>
                                    <td className="p-2">15 USD</td>
                                    <td className="p-2">32</td>
                                    <td className="p-2">
                                        <button className="bg-sky-500 text-white px-2 py-1 rounded mr-1">
                                            Update
                                        </button>
                                        <button className="bg-red-500 text-white px-2 py-1 rounded">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>


                        <div className="flex justify-between">
                            <div className="px-4 py-3 text-gray-600">
                                There are <span className="font-bold">2</span> items in your shopping
                                cart.
                            </div>
                            <div className="px-5 py-3 mr-14 text-red-600 font-bold text-right text-lg">
                                630 USD
                            </div>
                        </div>
                    </div>
                    <div className="p-3 mt-5 bg-green-100 border border-green-300 text-green-700 rounded">
                        Add to cart successfully
                    </div>
                </div>
            </div>
        </div>
    );
}
