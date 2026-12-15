
function Orders() {
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');

  return (
    <section>
      <h1>Order History</h1>

      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        orders.slice().reverse().map(order => (
          <div className="order-card" key={order.id}>
            <h3>Order #{order.id}</h3>
            <p>Date: {order.date}</p>

            {order.items.map(item => (
              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <strong>Total: ${order.total.toFixed(2)}</strong>
            <p className="success">Payment: Confirmed (Mock)</p>
          </div>
        ))
      )}
    </section>
  );
}

export default Orders;
