import { useState } from "react";
import ProdcutListPresenter from "./ProductListPresenter";
import { useEffect } from "react";

const ProdcutListContainer = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterText, setFilterText] = useState("");
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const handleSort = (order) => {
    setSortOrder(order);
  };

  const handleFilter = (event) => {
    setFilterText(event.target.value);
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(filterText.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });
  return (
    <>
      <ProdcutListPresenter
        cart={cart}
        onAddToCart={handleAddToCart}
        sortedProducts={sortedProducts}
        onSort={handleSort}
        onFilter={handleFilter}
        filterText={filterText}
        error={error}
        loading={loading}
      />
    </>
  );
};

export default ProdcutListContainer;
