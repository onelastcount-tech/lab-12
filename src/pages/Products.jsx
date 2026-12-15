
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  useEffect(() => {
    fetch('http://localhost:3000/products')
      .then(response => {
        if (!response.ok) throw new Error('Could not load products');
        return response.json();
      })
      .then(data => setProducts(data))
      .catch(() => setError('Unable to load products. Start the API server.'))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <div className="section-heading">
        <h1>Our Products</h1>
        <span>Cart Items: {cartCount}</span>
      </div>

      <input
        aria-label="Search products"
        className="search"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-icon">🛍️</div>
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <h3>${product.price}</h3>

              <button onClick={() => dispatch(addToCart(product))}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;
