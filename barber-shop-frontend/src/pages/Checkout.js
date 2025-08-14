import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaCreditCard, FaTruck, FaLock, FaArrowLeft, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const CheckoutContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 2rem;
`;

const CheckoutHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const CheckoutTitle = styled.h1`
  font-size: 3rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const CheckoutSubtitle = styled.p`
  font-size: 1.2rem;
  color: #7f8c8d;
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  margin-bottom: 2rem;
  
  &:hover {
    color: #2980b9;
  }
`;

const CheckoutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CheckoutForm = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const FormSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
`;

const Input = styled.input`
  padding: 0.8rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
  }
  
  &::placeholder {
    color: #bdc3c7;
  }
`;

const TextArea = styled.textarea`
  padding: 0.8rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 1rem;
  resize: vertical;
  min-height: 100px;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
  }
  
  &::placeholder {
    color: #bdc3c7;
  }
`;

const Select = styled.select`
  padding: 0.8rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const PaymentOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const PaymentOption = styled.label`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #3498db;
    background: #f8f9fa;
  }
  
  input[type="radio"]:checked + & {
    border-color: #3498db;
    background: #ebf3fd;
  }
`;

const RadioInput = styled.input`
  display: none;
`;

const PaymentIcon = styled.div`
  font-size: 1.5rem;
  color: #3498db;
`;

const PaymentInfo = styled.div`
  flex: 1;
`;

const PaymentTitle = styled.div`
  font-weight: 600;
  color: #2c3e50;
`;

const PaymentDescription = styled.div`
  font-size: 0.9rem;
  color: #7f8c8d;
`;

const CheckoutSummary = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  height: fit-content;
  position: sticky;
  top: 2rem;
`;

const SummaryTitle = styled.h2`
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #ecf0f1;
  
  &:last-child {
    border-bottom: none;
    font-weight: 700;
    font-size: 1.2rem;
    color: #2c3e50;
  }
`;

const OrderItems = styled.div`
  margin-bottom: 1.5rem;
`;

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;

const PlaceOrderButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
    transform: none;
  }
`;

const Checkout = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'France',
    deliveryMethod: 'standard',
    paymentMethod: 'card',
    notes: ''
  });

  const [orderItems] = useState([
    { name: 'Lisseur GHD Platinum+', quantity: 1, price: 299.99 },
    { name: 'Tondeuse Wahl 5-Star', quantity: 2, price: 189.99 }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getSubtotal = () => {
    return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getShippingCost = () => {
    return formData.deliveryMethod === 'express' ? 15.99 : 0;
  };

  const getTotal = () => {
    return getSubtotal() + getShippingCost();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implémenter la logique de commande
    console.log('Commande soumise:', formData);
  };

  return (
    <CheckoutContainer>
      <CheckoutHeader>
        <BackButton to="/cart">
          <FaArrowLeft /> Retour au panier
        </BackButton>
        <CheckoutTitle>💳 Finaliser la Commande</CheckoutTitle>
        <CheckoutSubtitle>Remplissez vos informations de livraison et de paiement</CheckoutSubtitle>
      </CheckoutHeader>

      <form onSubmit={handleSubmit}>
        <CheckoutContent>
          <CheckoutForm>
            <FormSection>
              <SectionTitle>
                <FaUser /> Informations personnelles
              </SectionTitle>
              <FormGrid>
                <FormGroup>
                  <Label>Prénom *</Label>
                  <Input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Votre prénom"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Label>Nom *</Label>
                  <Input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Votre nom"
                    required
                  />
                </FormGroup>
              </FormGrid>
              <FormGrid>
                <FormGroup>
                  <Label>Email *</Label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="votre@email.com"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Label>Téléphone *</Label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="0123456789"
                    required
                  />
                </FormGroup>
              </FormGrid>
            </FormSection>

            <FormSection>
              <SectionTitle>
                <FaMapMarkerAlt /> Adresse de livraison
              </SectionTitle>
              <FormGroup>
                <Label>Adresse *</Label>
                <Input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Rue de la Paix"
                  required
                />
              </FormGroup>
              <FormGrid>
                <FormGroup>
                  <Label>Ville *</Label>
                  <Input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Paris"
                    required
                  />
                </FormGroup>
                <FormGroup>
                  <Label>Code postal *</Label>
                  <Input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="75001"
                    required
                  />
                </FormGroup>
              </FormGrid>
              <FormGroup>
                <Label>Pays</Label>
                <Select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                >
                  <option value="France">France</option>
                  <option value="Belgique">Belgique</option>
                  <option value="Suisse">Suisse</option>
                  <option value="Luxembourg">Luxembourg</option>
                </Select>
              </FormGroup>
            </FormSection>

            <FormSection>
              <SectionTitle>
                <FaTruck /> Mode de livraison
              </SectionTitle>
              <PaymentOptions>
                <PaymentOption>
                  <RadioInput
                    type="radio"
                    name="deliveryMethod"
                    value="standard"
                    checked={formData.deliveryMethod === 'standard'}
                    onChange={handleInputChange}
                  />
                  <PaymentIcon>🚚</PaymentIcon>
                  <PaymentInfo>
                    <PaymentTitle>Livraison standard (Gratuite)</PaymentTitle>
                    <PaymentDescription>3-5 jours ouvrables</PaymentDescription>
                  </PaymentInfo>
                </PaymentOption>
                <PaymentOption>
                  <RadioInput
                    type="radio"
                    name="deliveryMethod"
                    value="express"
                    checked={formData.deliveryMethod === 'express'}
                    onChange={handleInputChange}
                  />
                  <PaymentIcon>⚡</PaymentIcon>
                  <PaymentInfo>
                    <PaymentTitle>Livraison express (+15.99€)</PaymentTitle>
                    <PaymentDescription>1-2 jours ouvrables</PaymentDescription>
                  </PaymentInfo>
                </PaymentOption>
              </PaymentOptions>
            </FormSection>

            <FormSection>
              <SectionTitle>
                <FaCreditCard /> Mode de paiement
              </SectionTitle>
              <PaymentOptions>
                <PaymentOption>
                  <RadioInput
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleInputChange}
                  />
                  <PaymentIcon>💳</PaymentIcon>
                  <PaymentInfo>
                    <PaymentTitle>Carte bancaire</PaymentTitle>
                    <PaymentDescription>Visa, Mastercard, American Express</PaymentDescription>
                  </PaymentInfo>
                </PaymentOption>
                <PaymentOption>
                  <RadioInput
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={handleInputChange}
                  />
                  <PaymentIcon>🔒</PaymentIcon>
                  <PaymentInfo>
                    <PaymentTitle>PayPal</PaymentTitle>
                    <PaymentDescription>Paiement sécurisé</PaymentDescription>
                  </PaymentInfo>
                </PaymentOption>
              </PaymentOptions>
            </FormSection>

            <FormSection>
              <SectionTitle>Notes de commande</SectionTitle>
              <FormGroup>
                <Label>Instructions spéciales (optionnel)</Label>
                <TextArea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Instructions de livraison, demandes spéciales..."
                />
              </FormGroup>
            </FormSection>
          </CheckoutForm>

          <CheckoutSummary>
            <SummaryTitle>Résumé de la commande</SummaryTitle>
            
            <OrderItems>
              {orderItems.map((item, index) => (
                <OrderItem key={index}>
                  <span>{item.name} x{item.quantity}</span>
                  <span>{(item.price * item.quantity).toFixed(2)} €</span>
                </OrderItem>
              ))}
            </OrderItems>

            <SummaryRow>
              <span>Sous-total</span>
              <span>{getSubtotal().toFixed(2)} €</span>
            </SummaryRow>
            <SummaryRow>
              <span>Livraison</span>
              <span>{getShippingCost() === 0 ? 'Gratuite' : `${getShippingCost().toFixed(2)} €`}</span>
            </SummaryRow>
            <SummaryRow>
              <span>Total</span>
              <span>{getTotal().toFixed(2)} €</span>
            </SummaryRow>
            
            <PlaceOrderButton type="submit">
              <FaLock /> Placer la commande
            </PlaceOrderButton>
          </CheckoutSummary>
        </CheckoutContent>
      </form>
    </CheckoutContainer>
  );
};

export default Checkout;
