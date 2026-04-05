import React from 'react';
import { useAppContext } from '../context/AppContext';

function CartItem({ item }) {
  console.log(`CartItem ${item.name} rendered`);

  const { dispatch } = useAppContext();

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  // This component receives user and theme props but doesn't use them
  // causing unnecessary re-renders

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '10px',
      border: '1px solid #ddd',
      margin: '5px 0'
    }}>
      <div>
        <strong>{item.name}</strong>
        <div>${item.price}</div>
      </div>
      <button onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </div>
  );
}

export default React.memo(CartItem);
