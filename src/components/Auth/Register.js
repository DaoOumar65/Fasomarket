import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    type: 'client' // client or vendeur
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = formData.type === 'vendeur' ? '/inscription-vendeur' : '/inscription-client';
      await axios.post(`http://localhost:8000/api${endpoint}`, formData);
      // Redirect to login
      window.location.href = '/login';
    } catch (err) {
      setError('Erreur d\'inscription');
    }
  };

  return (
    <div>
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Nom" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Mot de passe" value={formData.password} onChange={handleChange} required />
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="client">Client</option>
          <option value="vendeur">Vendeur</option>
        </select>
        <button type="submit">S'inscrire</button>
      </form>
      {error && <p>{error}</p>}
    </div>
  );
};

export default Register;
