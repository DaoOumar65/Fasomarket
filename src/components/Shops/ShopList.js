import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ShopList = () => {
  const [shops, setShops] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchShops = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8000/api/boutiques', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setShops(response.data);
      } catch (err) {
        setError('Erreur lors du chargement des boutiques');
      }
    };
    fetchShops();
  }, []);

  return (
    <div>
      <h2>Liste des Boutiques</h2>
      {error && <p>{error}</p>}
      <ul>
        {shops.map(shop => (
          <li key={shop.id}>
            <h3>{shop.name}</h3>
            <p>{shop.description}</p>
            <p>Localisation: {shop.location}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShopList;
