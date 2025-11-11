const CartSummery = ({ cart }) => {
  return (
    <>
      <div>
        <h2>Cart</h2>
        <p>Items in cart: {cart.length}</p>
        <p>
          Total: $
          {cart.reduce((total, product) => total + product.price, 0).toFixed(2)}
        </p>
      </div>
    </>
  );
};

export default CartSummery;
