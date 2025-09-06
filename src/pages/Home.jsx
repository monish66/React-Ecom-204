import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

function Home() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');

  const fetchProducts = async () => {
    const url = searchQuery
      ? `https://dummyjson.com/products/search?q=${searchQuery}`
      : category
        ? `https://dummyjson.com/products/category/${category}`
        : `https://dummyjson.com/products`;
    const res = await fetch(url);
    const data = await res.json();
    setProducts(data.products);
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, category]);

  return (
    <div className="container mt-4">
      <SearchBar setSearchQuery={setSearchQuery} />
      <CategoryFilter setCategory={setCategory} />
      <div className="row mt-4">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
