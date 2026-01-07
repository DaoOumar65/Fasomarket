import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ShopList from './components/Shops/ShopList';
import ProductList from './components/Products/ProductList';
import OrderList from './components/Orders/OrderList';
import './App.css';

function App() {
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/">Accueil</Link>
          {!token ? (
            <>
              <Link to="/login">Connexion</Link>
              <Link to="/register">Inscription</Link>
            </>
          ) : (
            <>
              <Link to="/shops">Boutiques</Link>
              <Link to="/products">Produits</Link>
              <Link to="/orders">Commandes</Link>
              <button onClick={handleLogout}>Déconnexion</button>
            </>
          )}
        </nav>
        <Routes>
          <Route path="/" element={<h1>Bienvenue sur FasoMarket</h1>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/shops" element={<ShopList />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/orders" element={<OrderList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
