import React from 'react';
import styled from 'styled-components';
import { FaShoppingCart, FaTrash } from 'react-icons/fa';

const CartContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 2rem;
`;

const Cart = () => {
  return (
    <CartContainer>
      <h1>🛒 Mon Panier</h1>
      <p>Page en cours de développement...</p>
    </CartContainer>
  );
};

export default Cart;
