import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8000/api/produits', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProducts(response.data);
      } catch (err) {
        setError('Erreur lors du chargement des produits');
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Liste des Produits</h2>
      {error && <p>{error}</p>}
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>Prix: {product.price} FCFA</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
