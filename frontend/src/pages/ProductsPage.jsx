import { useContext, useEffect } from "react";
import { fetchProducts } from "api/productsApi";
import { cartContext } from "contexts/cartContext";
import { productContext } from "contexts/productContext";
import { useNavigate } from "react-router";

export default function ProductsPage() {
  const {
    search,
    sortBy,
    products,
    filterBy,
    setSortBy,
    handleSort,
    setProducts,
    handleSearch,
    handleFilter,
    tempProducts,
  } = useContext(productContext);

  const navigate = useNavigate();
  const { addToCart } = useContext(cartContext);

  useEffect(() => {
    async function load() {
      const data = await fetchProducts();
      setProducts(data);
      tempProducts.current = data;
    }
    load();
  }, []);

  return (
    <>
      <div className="p-5">
        <h1 className="text-center font-semibold text-3xl underline">
          Product Management Dashboard
        </h1>

        <div className="flex justify-between items-center">
          <h2 className="text-2xl">Products</h2>
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="bg-green-500 p-2 rounded-md mb-4 cursor-pointer"
          >
            View Cart
          </button>
        </div>

        <form className="flex items-center gap-4">
          <div>
            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search products..."
              className="border rounded px-2 py-1"
            />
          </div>

          <div>
            <label>Sort By: </label>
            <select
              value={sortBy}
              className="border"
              onClick={handleSort}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="low">Price (Low to High)</option>
              <option value="high">Price (High to Low)</option>
              <option value="rating">Rating (High to Low)</option>
            </select>
          </div>

          <div>
            <label>Filter By: </label>
            <select value={filterBy} className="border" onChange={handleFilter}>
              <option value="low">All</option>
              {[...new Set(tempProducts.current.map((p) => p.category))].map(
                (cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                )
              )}
            </select>
          </div>
        </form>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {products.length === 0 ? (
            <p className="text-4xl">No products found</p>
          ) : (
            products.map((p) => (
              <div
                key={p.id}
                className="p-3 shadow rounded border-gray-500 border-2"
              >
                <img src={p.thumbnail} alt={p.title} />
                <h1 className="text-xl font-bold">{p.title}</h1>
                <p>Price: ${p.price}</p>
                <p>Rating: {p.rating}</p>
                <p>Stock: {p.stock > 0 ? "In Stock" : "Out of Stock"}</p>
                <p>Category: {p.category}</p>
                <button
                  onClick={() => addToCart({ ...p, quantity: 1 })}
                  className="bg-blue-500 p-1 rounded-md cursor-pointer"
                  type="button"
                >
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
