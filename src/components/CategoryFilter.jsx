import React, { useEffect, useState } from 'react';

function CategoryFilter({ setCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  return (
    <select className="form-select mt-3" onChange={(e) => setCategory(e.target.value)}>
      <option value="">All Categories</option>
     {categories.map((cat) => (
  <option key={cat.slug} value={cat.slug}>
    {cat.name}
  </option>
))}
    </select>
  );
}

export default CategoryFilter;
