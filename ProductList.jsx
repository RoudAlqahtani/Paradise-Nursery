import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80',
        description: 'Produces oxygen at night and thrives in low light.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
        description: 'Easy-care trailing plant known for filtering indoor air.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image: 'https://images.unsplash.com/photo-1593691509926-2c44d8f21e88?auto=format&fit=crop&w=600&q=80',
        description: 'Elegant white blooms with strong air-cleaning qualities.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image: 'https://images.unsplash.com/photo-1587334274328-64186a80a94f?auto=format&fit=crop&w=600&q=80',
        description: 'Lush feathery fronds that add natural humidity indoors.',
        cost: '$16',
      },
      {
        name: 'Rubber Plant',
        image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
        description: 'Glossy deep-green leaves that make a bold statement.',
        cost: '$22',
      },
      {
        name: 'Areca Palm',
        image: 'https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?auto=format&fit=crop&w=600&q=80',
        description: 'Soft tropical palm fronds for bright living spaces.',
        cost: '$25',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: 'https://images.unsplash.com/photo-1528722828814-77b9b83aaf02?auto=format&fit=crop&w=600&q=80',
        description: 'Calming floral scent loved for bedrooms and sunny windows.',
        cost: '$14',
      },
      {
        name: 'Jasmine',
        image: 'https://images.unsplash.com/photo-1592729645009-b2b084403562?auto=format&fit=crop&w=600&q=80',
        description: 'Sweet-smelling blooms that bring a fresh fragrance.',
        cost: '$17',
      },
      {
        name: 'Rosemary',
        image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80',
        description: 'Pine-like aromatic herb ideal for sunny ledges and cooking.',
        cost: '$11',
      },
      {
        name: 'Peppermint',
        image: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=600&q=80',
        description: 'Crisp, refreshing menthol leaves that grow quickly.',
        cost: '$10',
      },
      {
        name: 'Lemon Balm',
        image: 'https://images.unsplash.com/photo-1509423350716-9f20460e6fe8?auto=format&fit=crop&w=600&q=80',
        description: 'Soft citrus-scented foliage for a bright, uplifting mood.',
        cost: '$12',
      },
      {
        name: 'Eucalyptus',
        image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
        description: 'Silver-green leaves releasing a crisp, spa-like aroma.',
        cost: '$19',
      },
    ],
  },
  {
    category: 'Low Maintenance Succulents',
    plants: [
      {
        name: 'Aloe Vera',
        image: 'https://images.unsplash.com/photo-1509587584826-7933a782dad1?auto=format&fit=crop&w=600&q=80',
        description: 'Hardy succulent with soothing gel inside thick leaves.',
        cost: '$13',
      },
      {
        name: 'Jade Plant',
        image: 'https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=600&q=80',
        description: 'Classic woody-stemmed succulent that needs minimal watering.',
        cost: '$15',
      },
      {
        name: 'Zebra Haworthia',
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b35cc3?auto=format&fit=crop&w=600&q=80',
        description: 'Compact striped rosette great for desks and shelves.',
        cost: '$11',
      },
      {
        name: 'Echeveria',
        image: 'https://images.unsplash.com/photo-1520302519791-6e2660a5d1dd?auto=format&fit=crop&w=600&q=80',
        description: 'Symmetrical rosette succulent with soft pastel tones.',
        cost: '$12',
      },
      {
        name: 'Burro Tail',
        image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
        description: 'Trailing beaded stems ideal for hanging planters.',
        cost: '$16',
      },
      {
        name: 'String of Pearls',
        image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=80',
        description: 'Delicate cascading spheres that love bright indirect light.',
        cost: '$14',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isAddedToCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  const handlePlantsNavClick = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand" onClick={onHomeClick}>
          Paradise Nursery
        </div>
        <div className="nav-links">
          <button type="button" className="nav-link-btn" onClick={onHomeClick}>
            Home
          </button>
          <button type="button" className="nav-link-btn" onClick={handlePlantsNavClick}>
            Plants
          </button>
          <button type="button" className="cart-icon-btn" onClick={handleCartClick}>
            <span aria-hidden="true">🛒</span>
            <span>Cart</span>
            <span className="cart-count-badge">{totalQuantity}</span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="products-section">
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} className="category-block">
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="product-grid">
                {categoryObj.plants.map((plant) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div key={plant.name} className="product-card">
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="product-image"
                      />
                      <h3 className="product-name">{plant.name}</h3>
                      <p className="product-price">{plant.cost}</p>
                      <p className="product-desc">{plant.description}</p>
                      <button
                        type="button"
                        className={`add-to-cart-btn ${added ? 'added' : ''}`}
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;