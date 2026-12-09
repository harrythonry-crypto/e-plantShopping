import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import { createPlantSvg } from './plantImages';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: createPlantSvg('#ecfdf5', '#15803d', '#b45309', '#22c55e'),
          description: 'Produces oxygen at night and filters indoor toxins.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: createPlantSvg('#f0fdf4', '#16a34a', '#9a3412', '#4ade80'),
          description: 'Hardy trailing foliage that cleans indoor air.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image: createPlantSvg('#eff6ff', '#166534', '#78350f', '#22c55e'),
          description: 'Elegant white blooms that remove mold spores.',
          cost: '$18',
        },
        {
          name: 'Boston Fern',
          image: createPlantSvg('#f0fdfa', '#047857', '#a16207', '#10b981'),
          description: 'Lush arching fronds that act as a natural humidifier.',
          cost: '$20',
        },
        {
          name: 'Rubber Plant',
          image: createPlantSvg('#fef2f2', '#14532d', '#7c2d12', '#15803d'),
          description: 'Glossy deep-green leaves that absorb airborne pollutants.',
          cost: '$22',
        },
        {
          name: 'Areca Palm',
          image: createPlantSvg('#fefce8', '#15803d', '#92400e', '#4ade80'),
          description: 'Feathery tropical palm that refreshes bright living rooms.',
          cost: '$25',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: createPlantSvg('#f5f3ff', '#6d28d9', '#92400e', '#a855f7'),
          description: 'Calming purple spikes with a soothing herbal scent.',
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image: createPlantSvg('#fdf2f8', '#15803d', '#78350f', '#f472b6'),
          description: 'Sweet-scented blossoms that perfume evening rooms.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image: createPlantSvg('#ecfeff', '#0f766e', '#a16207', '#14b8a6'),
          description: 'Invigorating pine-like aroma ideal for sunny windows.',
          cost: '$15',
        },
        {
          name: 'Mint',
          image: createPlantSvg('#f0fdf4', '#16a34a', '#b45309', '#34d399'),
          description: 'Crisp, refreshing leaves great for tea and kitchen sills.',
          cost: '$12',
        },
        {
          name: 'Lemon Balm',
          image: createPlantSvg('#fefce8', '#65a30d', '#92400e', '#a3e635'),
          description: 'Citrus-scented foliage that uplifts indoor spaces.',
          cost: '$14',
        },
        {
          name: 'Eucalyptus',
          image: createPlantSvg('#f0f9ff', '#0d9488', '#78350f', '#2dd4bf'),
          description: 'Silvery aromatic leaves prized for spa-like freshness.',
          cost: '$24',
        },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        {
          name: 'ZZ Plant',
          image: createPlantSvg('#f8fafc', '#166534', '#78350f', '#15803d'),
          description: 'Thrives in low light and needs minimal watering.',
          cost: '$25',
        },
        {
          name: 'Pothos',
          image: createPlantSvg('#f0fdf4', '#15803d', '#b45309', '#86efac'),
          description: 'Fast-growing trailing vine adaptable to any room.',
          cost: '$10',
        },
        {
          name: 'Aloe Vera',
          image: createPlantSvg('#ecfdf5', '#059669', '#9a3412', '#34d399'),
          description: 'Drought-tolerant succulent with soothing gel leaves.',
          cost: '$14',
        },
        {
          name: 'Jade Plant',
          image: createPlantSvg('#fffbeb', '#15803d', '#92400e', '#22c55e'),
          description: 'Compact tree-like succulent symbolizing good fortune.',
          cost: '$16',
        },
        {
          name: 'Cast Iron Plant',
          image: createPlantSvg('#f1f5f9', '#14532d', '#7c2d12', '#16a34a'),
          description: 'Nearly indestructible foliage for shaded corners.',
          cost: '$21',
        },
        {
          name: 'Haworthia Zebra',
          image: createPlantSvg('#fef2f2', '#047857', '#78350f', '#10b981'),
          description: 'Petite striped succulent suited for desks and shelves.',
          cost: '$11',
        },
      ],
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  const isPlantInCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand" onClick={onHomeClick}>
          <div className="brand-logo">&#127793;</div>
          <div className="brand-text">
            <h3>Paradise Nursery</h3>
            <i>Where Green Meets Serenity</i>
          </div>
        </div>

        <div className="navbar-links">
          <button
            type="button"
            className="nav-link-btn"
            onClick={onHomeClick}
          >
            Home
          </button>
          <button
            type="button"
            className={`nav-link-btn ${!showCart ? 'active' : ''}`}
            onClick={() => setShowCart(false)}
          >
            Plants
          </button>
          <button
            type="button"
            className={`cart-link ${showCart ? 'active' : ''}`}
            onClick={() => setShowCart(true)}
            aria-label="View Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="32"
              height="32"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="cart-count">{totalQuantity}</span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid-wrapper">
          {plantsArray.map((categoryObj) => (
            <section className="category-section" key={categoryObj.category}>
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="product-list">
                {categoryObj.plants.map((plant) => {
                  const added = isPlantInCart(plant.name);
                  return (
                    <article className="product-card" key={plant.name}>
                      <img
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                      />
                      <h3 className="product-title">{plant.name}</h3>
                      <p className="product-description">{plant.description}</p>
                      <p className="product-price">{plant.cost}</p>
                      <button
                        type="button"
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
