
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from '../store/cartSlice';
import Products from '../pages/Products';

const sampleProducts = [
  {
    id: 1,
    name: 'Laptop',
    category: 'Electronics',
    price: 850
  },
  {
    id: 2,
    name: 'Headphones',
    category: 'Accessories',
    price: 45
  }
];

function renderProducts() {
  const store = configureStore({
    reducer: { cart: cartReducer }
  });

  return render(
    <Provider store={store}>
      <Products />
    </Provider>
  );
}

beforeEach(() => {
  localStorage.clear();

  globalThis.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => sampleProducts
  });
});

describe('Products Component', () => {
  it('displays product names and prices', async () => {
    renderProducts();

    expect(await screen.findByText('Laptop')).toBeInTheDocument();
    expect(screen.getByText('$850')).toBeInTheDocument();
    expect(screen.getByText('Headphones')).toBeInTheDocument();
    expect(screen.getByText('$45')).toBeInTheDocument();
  });

  it('filters products using the search input', async () => {
    const user = userEvent.setup();

    renderProducts();

    await screen.findByText('Laptop');

    await user.type(
      screen.getByRole('textbox', { name: /search products/i }),
      'Laptop'
    );

    expect(screen.getByText('Laptop')).toBeInTheDocument();
    expect(screen.queryByText('Headphones')).not.toBeInTheDocument();
  });

  it('adds a product to the Redux cart', async () => {
    const user = userEvent.setup();

    renderProducts();

    await screen.findByText('Laptop');

    await user.click(
      screen.getAllByRole('button', { name: /add to cart/i })[0]
    );

    expect(screen.getByText('Cart Items: 1')).toBeInTheDocument();
  });
});
