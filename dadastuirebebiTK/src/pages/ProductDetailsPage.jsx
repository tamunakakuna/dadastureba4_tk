import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS_DATA } from '../data';

const ProductDetailsPage = ({ onAddToCart }) => {
  
  const { id } = useParams();
  
  
  const product = PRODUCTS_DATA.find((item) => item.id === Number(id));

  if (!product) {
    return <div style={{ padding: '2rem' }}>პროდუქტი ვერ მოიძებნა!</div>;
  }

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }}>⬅ მთავარზე დაბრუნება</Link>
      <h2>{product.title}</h2>
      <p style={{ fontSize: '18px', color: '#555' }}>კატეგორია: {product.category}</p>
      <p style={{ fontSize: '16px', margin: '15px 0' }}>{product.description}</p>
      <p style={{ fontSize: '22px', color: '#28a745', fontWeight: 'bold' }}>ფასი: {product.price} $</p>
      
      <button 
        onClick={() => onAddToCart(product)} 
        style={{ padding: '10px 20px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}
      >
        კალათაში დამატება
      </button>
    </div>
  );
};

export default ProductDetailsPage;