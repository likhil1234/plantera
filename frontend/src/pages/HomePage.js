import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/products?sort=rating`
      );
      setFeaturedProducts(response.data.products.slice(0, 6));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Plantera</h1>
          <p>Your Online Nursery for Plants & Accessories</p>
          <button className="cta-button" onClick={() => window.location.href = '/products'}>
            Shop Now
          </button>
        </div>
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-card" onClick={() => window.location.href = '/products?category=Indoor Plants'}>
            <h3>🪴 Indoor Plants</h3>
            <p>Perfect for your home interior</p>
          </div>
          <div className="category-card" onClick={() => window.location.href = '/products?category=Outdoor Plants'}>
            <h3>🌻 Outdoor Plants</h3>
            <p>Beautiful plants for your garden</p>
          </div>
          <div className="category-card" onClick={() => window.location.href = '/products?category=Accessories'}>
            <h3>🛠️ Accessories</h3>
            <p>Everything for plant care</p>
          </div>
        </div>
      </section>

      <section className="plant-tips">
        <h2>Planting Tips</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <h3>💧 Proper Watering</h3>
            <p>Most plants die from overwatering. Check soil moisture before watering.</p>
          </div>
          <div className="tip-card">
            <h3>☀️ Light Requirements</h3>
            <p>Match your plant to the right light level in your home.</p>
          </div>
          <div className="tip-card">
            <h3>🌱 Regular Feeding</h3>
            <p>Feed plants during growing season for best results.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
