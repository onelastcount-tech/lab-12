
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, clearCart } from '../store/cartSlice';
import { Link } from 'react-router-dom';

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <section>
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Shop now</Link></p>
      ) : (
        <>
          {items.map(item => (
            <div className="cart-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>${item.price} × {item.quantity}</p>
                <strong>Subtotal: ${item.price * item.quantity}</strong>
              </div>

              <div className="cart-actions">
                <button onClick={() => dispatch(removeFromCart(item.id))}>
                  −
                </button>
                <button onClick={() => dispatch(addToCart(item))}>
                  +
                </button>
              </div>
            </div>
          ))}

          <h2>Total: ${total.toFixed(2)}</h2>

          <button className="danger" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </button>

          <Link className="button-link" to="/checkout">
            Proceed to Checkout
          </Link>
        </>
      )}
    </section>
  );
}

export default Cart;
