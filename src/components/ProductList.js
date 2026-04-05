import { useMemo } from 'react';
import ProductCard from './ProductCard';
import { useAppContext } from '../context/AppContext';

function ProductList() {
  console.log('ProductList rendered');

  const { state } = useAppContext();
  const { products, searchTerm, selectedCategory } = state;

  // // Expensive filtering operation that runs on every render
  // const filteredProducts = products.filter(product => {
  //   const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
  //   const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
  //   // Intentional performance issue: unnecessary complex operation
  //   for (let i = 0; i < 1000; i++) {
  //     Math.random();
  //   }
    
  //   return matchesSearch && matchesCategory;
  // });

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
  }, [products, searchTerm, selectedCategory]);

  return (
    <div className="product-grid">
      {filteredProducts.map(product => (
        <ProductCard 
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

export default ProductList;
