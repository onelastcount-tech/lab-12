
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../store/cartSlice';
import { useNavigate, Link } from 'react-router-dom';

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(state => state.cart.items);
  const [message, setMessage] = useState('');

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  function placeOrder() {
    if (items.length === 0) {
      setMessage('Your cart is empty.');
      return;
    }

    const order = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: [...items],
      total
    };

    const previousOrders = JSON.parse(
      localStorage.getItem('orders') || '[]'
    );

    localStorage.setItem(
      'orders',
      JSON.stringify([...previousOrders, order])
    );

    dispatch(clearCart());
    setMessage('Order placed successfully! Mock payment confirmed.');

    setTimeout(() => navigate('/orders'), 1200);
  }

  return (
    <section>
      <h1>Checkout</h1>
      <h2>Order Summary</h2>

      {items.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Shop now</Link></p>
      ) : (
        <>
          {items.map(item => (
            <p key={item.id}>
              {item.name} × {item.quantity} — $
              {item.price * item.quantity}
            </p>
          ))}

          <h2>Total Payment: ${total.toFixed(2)}</h2>

          <button onClick={placeOrder}>
            Place Order (Mock Payment)
          </button>
        </>
      )}

      {message && <p className="success">{message}</p>}
    </section>
  );
}

export default Checkout;
