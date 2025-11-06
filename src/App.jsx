import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        if (data.products.length === 0) {
          setError('No products found.');
        } else {
          setProducts(data.products);
        }
      } catch (error) {
        setError(`Error: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  return (
    <div className="app-container">
      <h1>Məhsul Siyahısı</h1>
      {loading && <p>Məlumat yüklənir...</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="product-list">
        {products.length === 0 && !loading && !error ? (
          <p>No products available.</p>
        ) : (
          products.map((product) => (
            <div className="product-card" key={product.id}>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <p>Qiymət: ${product.price}</p>
              <img
                src={product.images[0]}
                alt={product.title}
                className="product-image"
                onError={(e) => {
                  e.target.src = 'https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg';
                }}
              />
              <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>

      <div className="cart">
        <h2>Shopping Cart ({cart.length} items)</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <h3>{item.title}</h3>
                <p>Price: ${item.price}</p>
                <button className="remove-from-cart-btn" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
