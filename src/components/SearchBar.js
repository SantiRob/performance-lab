import React from 'react';
import { useAppContext } from '../context/AppContext';

function SearchBar() {
  // This component re-renders unnecessarily when theme changes
  console.log('SearchBar rendered');

  const { state, dispatch } = useAppContext();
  const { searchTerm } = state;

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
    />
  );
}

export default SearchBar;
