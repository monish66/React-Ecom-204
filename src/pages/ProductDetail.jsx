import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} className="img-fluid mb-3" />
      <p>{product.description}</p>
      <h4>${product.price}</h4>
    </div>
  );
};

export default ProductDetail;
