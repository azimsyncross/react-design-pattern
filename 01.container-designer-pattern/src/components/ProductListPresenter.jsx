import CartSummery from "./CartLSummary";
import ProductList from "./ProductList";
import SortAndFilterController from "./SortAndFilterController";

const ProdcutListPresenter = ({
  cart,
  onAddToCart,
  sortedProducts,
  onSort,
  onFilter,
  filterText,
  error,
  loading,
}) => {
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  return (
    <>
      <div>
        <h1>Product Listing</h1>

        {/* Cart Summary */}
        <CartSummery cart={cart} />
        <hr />

        {/* Sort and Filter Controls */}
        <SortAndFilterController
          filterText={filterText}
          onFilter={onFilter}
          onSort={onSort}
        />
        <hr />

        {/* Product List */}
        <ProductList products={sortedProducts} onAddToCart={onAddToCart} />
      </div>
    </>
  );
};

export default ProdcutListPresenter;
