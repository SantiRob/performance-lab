import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';

function ProductCard( { product } ) {
  console.log(`ProductCard ${product.name} rendered`);

  const { state, dispatch } = useAppContext();
  const { cart } = state;

  // // Expensive calculation that runs on every render
  // const isInCart = cart.some(item => item.id === product.id);
  
  // // Unnecessary complex operation
  // const complexCalculation = () => {
  //   let result = 0;
  //   for (let i = 0; i < 10000; i++) {
  //     result += product.price * Math.random();
  //   }
  //   return result;
  // };

  const calculatedValue = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 10000; i++){
      result += product.price * Math.random();
    }
    return result;
  }, [product.price]);

  const isInCart = useMemo(() => {
    return cart.some(item => item.id === product.id);
  }, [cart, product.id]);

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <p style={{ fontSize: '10px', opacity: 0.5 }}>
        Calc: {calculatedValue.toFixed(2)}
      </p>
      <button 
        onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
        disabled={isInCart}
      >
        {isInCart ? 'In Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}

export default React.memo(ProductCard);
