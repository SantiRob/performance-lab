import { useMemo } from 'react';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import ThemeToggle from './ThemeToggle';
import { useAppContext } from '../context/AppContext';

        
function Header() {

  const { state } = useAppContext();
  const { user, cart } = state;

  // Intentional performance issue: expensive calculation on every render
  // const expensiveCalculation = () => {
  //   let result = 0;
  //   for (let i = 0; i < 100000; i++) {
  //     result += Math.random();
  //   }
  //   return result;
  // };

  const randomValue = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 10000; i++) {
      result += Math.random();
    }
    return result;
  }, []);

  return (
    <header className="card">
      <h1>E-Commerce Store</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <SearchBar/>
        <CategoryFilter/>
        <ThemeToggle/>
        
        <div>
          Welcome, {user.name}! Cart: {cart.length} items
        </div>
        
        <div style={{ fontSize: '12px', opacity: 0.7 }}>
          Random: {randomValue.toFixed(2)}
        </div>
      </div>
    </header>
  );
}

export default Header;
