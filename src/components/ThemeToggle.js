import React from 'react';
import { useAppContext } from '../context/AppContext';

function ThemeToggle() {
  console.log('ThemeToggle rendered');

  const { state, dispatch } = useAppContext();
  const { theme } = state;

  return (
    <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}

export default ThemeToggle;
