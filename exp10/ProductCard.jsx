import React, { useContext } from 'react';
import { ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product._id);
  };

  return (
    <div className="card">
      <div className="card-img-wrapper">
        <img src={product.imageUrl} alt={product.name} className="card-img" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-text">{product.description}</p>
        <div className="card-price">${product.price.toFixed(2)}</div>
        <button 
          className="btn btn-primary btn-block"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={18} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
