import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { FaStar, FaShoppingCart, FaHeart } from 'react-icons/fa';
import axios from 'axios';

const ProductDetailContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 2rem;
`;

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch product details from API
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <ProductDetailContainer>
        <div>Chargement...</div>
      </ProductDetailContainer>
    );
  }

  return (
    <ProductDetailContainer>
      <h1>Détails du Produit</h1>
      <p>Page en cours de développement...</p>
    </ProductDetailContainer>
  );
};

export default ProductDetail;
