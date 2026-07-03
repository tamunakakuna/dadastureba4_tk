import React, { useMemo } from 'react';

const Cart = ({ cartItems, onClear }) => {
  

  const totalCartPrice = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]); 

  return (
    <div style={{ width: '300px', borderLeft: '2px solid #eee', padding: '1rem', background: '#f9f9f9' }}>
      <h2>კალათა 🛒</h2>
      {cartItems.length === 0 ? (
        <p>კალათა ცარიელია</p>
      ) : (
        <div>
          <ul style={{ paddingLeft: '20px' }}>
            {cartItems.map((item) => (
              <li key={item.id} style={{ marginBottom: '10px' }}>
                {item.name} - {item.price} ₾ x {item.quantity}ც.
              </li>
            ))}
          </ul>
          <hr />
          <h3>ჯამი: {totalCartPrice} ₾</h3>
          <button onClick={onClear} style={{ width: '100%', padding: '10px', background: '#dc3545', color: '#fff', border: 'none', cursor: 'pointer' }}>
            კალათის გასუფთავება
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;