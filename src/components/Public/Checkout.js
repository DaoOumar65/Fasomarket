import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import fasoMarketAPI from '../../services/fasoMarketAPI';
import { authService } from '../../services/authService';

const Checkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    ville: '',
    code_postal: '',
    pays: 'Burkina Faso',
    mode_paiement: 'especes'
  });

  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  // Récupérer les articles du panier
  const { data: cartData, isLoading: cartLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: () => fasoMarketAPI.panier.lister(),
  });

  // Mutation pour passer la commande
  const orderMutation = useMutation({
    mutationFn: (orderData) => fasoMarketAPI.commandes.creer(orderData),
    onSuccess: (data) => {
      alert('Commande passée avec succès !');
      navigate(`/order-confirmation/${data.data.id}`);
    },
    onError: (error) => {
      alert('Erreur lors de la commande: ' + (error.response?.data?.message || error.message));
    }
  });

  useEffect(() => {
    if (cartData?.data) {
      setCartItems(cartData.data);
      const calculatedTotal = cartData.data.reduce((sum, item) => {
        return sum + (item.prix * item.quantite);
      }, 0);
      setTotal(calculatedTotal);
    }
  }, [cartData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = authService.getCurrentUser();
      if (!user) {
        alert('Vous devez être connecté pour passer une commande');
        navigate('/login');
        return;
      }

      // Validation
      if (!formData.nom || !formData.prenom || !formData.email || !formData.telephone || !formData.adresse) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
      }

      if (cartItems.length === 0) {
        alert('Votre panier est vide');
        return;
      }

      const orderData = {
        client_id: user.id,
        articles: cartItems.map(item => ({
          produit_id: item.produit_id,
          quantite: item.quantite,
          prix_unitaire: item.prix
        })),
        informations_livraison: formData,
        mode_paiement: formData.mode_paiement,
        total: total
      };

      await orderMutation.mutateAsync(orderData);

    } catch (error) {
      console.error('Erreur lors de la commande:', error);
      alert('Erreur lors de la commande: ' + error.message);
    }
  };

  if (cartLoading) {
    return (
      <div className="checkout-page">
        <div className="loading">Chargement du panier...</div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="page-header">
        <h1 className="page-title">Finaliser la commande</h1>
      </div>

      <div className="checkout-container">
        <form onSubmit={handleSubmit} className="checkout-form">
          {/* Informations de livraison */}
          <div className="form-section">
            <h3 className="section-title">═══ INFORMATIONS DE LIVRAISON ═══</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Prénom *</label>
                <input
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  required
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Nom *</label>
                <input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  className="form-control"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Téléphone *</label>
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleChange}
                required
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Adresse *</label>
              <textarea
                name="adresse"
                value={formData.adresse}
                onChange={handleChange}
                required
                rows="3"
                className="form-control"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Ville</label>
                <input
                  type="text"
                  name="ville"
                  value={formData.ville}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Code postal</label>
                <input
                  type="text"
                  name="code_postal"
                  value={formData.code_postal}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Pays</label>
              <select
                name="pays"
                value={formData.pays}
                onChange={handleChange}
                className="form-control"
              >
                <option value="Burkina Faso">Burkina Faso</option>
                <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                <option value="Mali">Mali</option>
                <option value="Niger">Niger</option>
                <option value="Togo">Togo</option>
                <option value="Bénin">Bénin</option>
              </select>
            </div>
          </div>

          {/* Mode de paiement */}
          <div className="form-section">
            <h3 className="section-title">═══ MODE DE PAIEMENT ═══</h3>

            <div className="form-group">
              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="mode_paiement"
                    value="especes"
                    checked={formData.mode_paiement === 'especes'}
                    onChange={handleChange}
                  />
                  <span>Paiement à la livraison (Espèces)</span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="mode_paiement"
                    value="carte"
                    checked={formData.mode_paiement === 'carte'}
                    onChange={handleChange}
                  />
                  <span>Carte bancaire</span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="mode_paiement"
                    value="mobile"
                    checked={formData.mode_paiement === 'mobile'}
                    onChange={handleChange}
                  />
                  <span>Mobile Money</span>
                </label>
              </div>
            </div>
          </div>

          {/* Récapitulatif de commande */}
          <div className="form-section">
            <h3 className="section-title">═══ RÉCAPITULATIF DE COMMANDE ═══</h3>

            <div className="order-summary">
              {cartItems.map(item => (
                <div key={item.id} className="order-item">
                  <div className="item-info">
                    <h4>{item.produit?.nom || 'Produit'}</h4>
                    <p>Quantité: {item.quantite}</p>
                  </div>
                  <div className="item-price">
                    {item.prix * item.quantite} FCFA
                  </div>
                </div>
              ))}

              <div className="order-total">
                <strong>Total: {total} FCFA</strong>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" onClick={() => navigate('/cart')} className="btn btn-secondary">
              Retour au panier
            </button>
            <button type="submit" className="btn btn-primary" disabled={orderMutation.isLoading}>
              {orderMutation.isLoading ? 'Traitement...' : 'Confirmer la commande'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
