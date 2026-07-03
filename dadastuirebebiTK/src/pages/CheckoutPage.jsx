import React from 'react';
import { Link } from 'react-router-dom';

const CheckoutPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('შეკვეთა წარმატებით გაფორმდა!');
  };

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      <h2>გაფორმება 💳</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input type="text" placeholder="სახელი და გვარი" required style={{ padding: '10px' }} />
        <input type="email" placeholder="ელ-ფოსტა" required style={{ padding: '10px' }} />
        <input type="text" placeholder="მისამართი" required style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
          შეკვეთის გაგზავნა
        </button>
      </form>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px' }}>უკან დაბრუნება</Link>
    </div>
  );
};

export default CheckoutPage;