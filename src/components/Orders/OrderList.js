import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8000/api/mes-commandes', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (err) {
        setError('Erreur lors du chargement des commandes');
      }
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <h2>Mes Commandes</h2>
      {error && <p>{error}</p>}
      <ul>
        {orders.map(order => (
          <li key={order.id}>
            <h3>Commande #{order.id}</h3>
            <p>Statut: {order.status}</p>
            <p>Total: {order.total} FCFA</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderList;
