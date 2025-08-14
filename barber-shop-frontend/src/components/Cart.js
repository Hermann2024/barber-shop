import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaTrash, FaMinus, FaPlus, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ProductImage from './ProductImage';

const CartContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 2rem;
`;

const CartHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const CartTitle = styled.h1`
  font-size: 3rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const CartSubtitle = styled.p`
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

const CartContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const CartItem = styled.div`
  display: grid;
  grid-template-columns: auto 2fr 1fr 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #ecf0f1;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 0.5rem;
  }
`;

const ItemImageContainer = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 10px;
  overflow: hidden;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ItemName = styled.h3`
  font-size: 1.2rem;
  color: #2c3e50;
  margin: 0;
`;

const ItemBrand = styled.p`
  color: #7f8c8d;
  margin: 0;
  font-size: 0.9rem;
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityButton = styled.button`
  background: #3498db;
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.3s ease;
  
  &:hover {
    background: #2980b9;
  }
  
  &:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
  }
`;

const Quantity = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  min-width: 30px;
  text-align: center;
`;

const ItemPrice = styled.div`
  text-align: right;
  font-weight: 600;
  font-size: 1.2rem;
  color: #2c3e50;
`;

const RemoveButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 50%;
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.3s ease;
  
  &:hover {
    background: #c0392b;
  }
`;

const CartSummary = styled.div`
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

const CheckoutButton = styled.button`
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
  
  &:hover {
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
    transform: none;
  }
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 4rem 2rem;
`;

const EmptyCartIcon = styled.div`
  font-size: 4rem;
  color: #bdc3c7;
  margin-bottom: 1rem;
`;

const EmptyCartText = styled.p`
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
`;

const ContinueShoppingButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
  color: white;
  text-decoration: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-weight: 600;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Lisseur Professionnel GHD Platinum+',
      brand: 'GHD',
      price: 299.99,
      category: 'Lisseurs',
      quantity: 1
    },
    {
      id: 2,
      name: 'Tondeuse Wahl Professional 5-Star',
      brand: 'Wahl',
      price: 189.99,
      category: 'Tondeuses',
      quantity: 2
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  if (cartItems.length === 0) {
    return (
      <CartContainer>
        <EmptyCart>
          <EmptyCartIcon>🛒</EmptyCartIcon>
          <EmptyCartText>Votre panier est vide</EmptyCartText>
          <ContinueShoppingButton to="/products">
            Continuer les achats
          </ContinueShoppingButton>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartHeader>
        <BackButton to="/products">
          <FaArrowLeft /> Retour aux produits
        </BackButton>
        <CartTitle>🛒 Mon Panier</CartTitle>
        <CartSubtitle>Vous avez {getTotalItems()} article(s) dans votre panier</CartSubtitle>
      </CartHeader>

      <CartContent>
        <CartItems>
          {cartItems.map(item => (
            <CartItem key={item.id}>
              <ItemImageContainer>
                <ProductImage product={item} size="small" />
              </ItemImageContainer>
              <ItemInfo>
                <ItemName>{item.name}</ItemName>
                <ItemBrand>{item.brand}</ItemBrand>
              </ItemInfo>
              <QuantityControl>
                <QuantityButton 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  <FaMinus />
                </QuantityButton>
                <Quantity>{item.quantity}</Quantity>
                <QuantityButton 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <FaPlus />
                </QuantityButton>
              </QuantityControl>
              <ItemPrice>{(item.price * item.quantity).toFixed(2)} €</ItemPrice>
              <RemoveButton onClick={() => removeItem(item.id)}>
                <FaTrash />
              </RemoveButton>
            </CartItem>
          ))}
        </CartItems>

        <CartSummary>
          <SummaryTitle>Résumé de la commande</SummaryTitle>
          <SummaryRow>
            <span>Sous-total ({getTotalItems()} article(s))</span>
            <span>{getTotalPrice().toFixed(2)} €</span>
          </SummaryRow>
          <SummaryRow>
            <span>Livraison</span>
            <span>Gratuite</span>
          </SummaryRow>
          <SummaryRow>
            <span>Total</span>
            <span>{getTotalPrice().toFixed(2)} €</span>
          </SummaryRow>
          
          <CheckoutButton>
            Procéder au paiement
          </CheckoutButton>
        </CartSummary>
      </CartContent>
    </CartContainer>
  );
};

export default Cart;
