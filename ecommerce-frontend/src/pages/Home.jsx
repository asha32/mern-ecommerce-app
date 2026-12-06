
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import ProductCard from "../components/ProductCard";

function Home() {
  const dispatch = useDispatch();

  const { items, loading, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();

    dispatch(fetchProducts({
      search,
      category,
    }));
  };

  return (
    <div className="container py-5">
      <div className="text-center p-5 bg-primary text-white rounded mb-5">
        <h1>Welcome to ShopEase</h1>
        <p>Discover amazing products at great prices!</p>
      </div>

      <h2 className="mb-4">Our Products</h2>

      <form onSubmit={handleSearch} className="row g-2 mb-4">
        <div className="col-md-7">
          <input
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-primary w-100">
            Search
          </button>
        </div>
      </form>

      {loading && <p>Loading products...</p>}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="row g-4">
          {items.length > 0 ? (
            items.map((product) => (
              <div className="col-md-4 col-lg-3" key={product._id}>
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
