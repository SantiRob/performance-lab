import React from 'react';
import { useAppContext } from '../context/AppContext';

function CategoryFilter() {
  console.log('CategoryFilter rendered');

  const { state, dispatch } = useAppContext();
  const { selectedCategory } = state;

  const categories = ['All', 'Electronics', 'Education'];

  return (
    <select 
      value={selectedCategory} 
      onChange={(e) => dispatch({ type: 'SET_CATEGORY', payload: e.target.value })}>
      {categories.map(category => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;
