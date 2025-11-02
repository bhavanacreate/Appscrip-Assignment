export const metadata = {
  title: "Appscrip Store | Shop the Latest Products",
  description: "Buy top-quality items from the Appscrip Store. Fast delivery, secure checkout, and great deals.",
};

export default function Home() {
  const products = [
    { id: 1, name: "Stylish Backpack", price: "₹1,499", image: "/product-placeholder.jpg" },
    { id: 2, name: "Wireless Headphones", price: "₹2,999", image: "/product-placeholder.jpg" },
    { id: 3, name: "Smart Watch", price: "₹3,499", image: "/product-placeholder.jpg" },
    { id: 4, name: "Running Shoes", price: "₹2,199", image: "/product-placeholder.jpg" },
    { id: 5, name: "Sunglasses", price: "₹799", image: "/product-placeholder.jpg" },
  ];

  return (
    <main className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Appscrip Logo" className="w-12 h-12" />
          <h1 className="text-3xl font-bold">Appscrip Store</h1>
        </div>
        <nav className="mt-4 sm:mt-0">
          <ul className="flex gap-6 text-lg">
            <li className="hover:text-blue-600 cursor-pointer">Home</li>
            <li className="hover:text-blue-600 cursor-pointer">Shop</li>
            <li className="hover:text-blue-600 cursor-pointer">Contact</li>
          </ul>
        </nav>
      </header>

      {/* Banner */}
      <div className="mb-8">
        <img
          src="/banner.jpg"
          alt="Online Shopping Banner"
          className="w-full rounded-lg shadow-lg"
        />
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border border-gray-400 rounded px-4 py-2 w-full"
        />
      </div>

      {/* Products */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover rounded"
              />
              <h3 className="mt-4 text-lg font-medium">{product.name}</h3>
              <p className="text-gray-600">{product.price}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
