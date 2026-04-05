import { AppProvider, useAppContext } from './context/AppContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import UserProfile from './components/UserProfile';
import './App.css';
import { StrictMode } from 'react';

function AppContent() {
  const { state } = useAppContext();
  const { theme } = state;

  return (
    <div className={`app ${theme}`}>
      <Header />
      <div className="main-content">
        <ProductList />
        <div className="sidebar">
          <Cart />
          <UserProfile />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <StrictMode>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </StrictMode>
  );
}

export default App;