import React, { useState } from 'react';
import styled from 'styled-components';
import { getRealProductImage, getDefaultRealImageByCategory } from '../data/realProductImages';

const ImageContainer = styled.div`
  width: 100%;
  height: ${props => props.size === 'small' ? '120px' : props.size === 'large' ? '350px' : '250px'};
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  background: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    transform: scale(1.02);
    transition: transform 0.3s ease;
  }
`;

const StyledImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
  opacity: ${props => props.loaded ? 1 : 0};
`;

const Placeholder = styled.div`
  width: 100%;
  height: 100%;
  background: ${props => props.color || '#F399B9'};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  text-align: center;
  position: absolute;
  top: 0;
  left: 0;
  opacity: ${props => props.loaded ? 0 : 1};
  transition: opacity 0.3s ease;
`;

const Icon = styled.div`
  font-size: ${props => props.size === 'small' ? '2rem' : props.size === 'large' ? '4rem' : '3rem'};
  margin-bottom: 0.5rem;
`;

const Text = styled.div`
  font-size: ${props => props.size === 'small' ? '0.9rem' : props.size === 'large' ? '1.5rem' : '1.2rem'};
  font-weight: 600;
`;

const Category = styled.div`
  font-size: ${props => props.size === 'small' ? '0.7rem' : props.size === 'large' ? '1.1rem' : '0.9rem'};
  opacity: 0.8;
  margin-top: 0.25rem;
`;

const ProductImage = ({ product, size = 'medium' }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Obtenir l'image réelle du produit
  const productImage = getRealProductImage(product);
  const defaultImage = getDefaultRealImageByCategory(product.category);
  
  // Utiliser l'image du produit ou l'image par défaut de la catégorie
  const imageToUse = productImage || defaultImage;

  const getPlaceholderConfig = () => {
    const name = product.name.toLowerCase();
    const category = product.category?.toLowerCase();
    
    // Configuration par nom de produit
    if (name.includes('ghd') || name.includes('lisseur')) {
      return {
        color: '#F399B9',
        icon: '💇',
        text: 'Lisseur',
        category: 'Professionnel'
      };
    }
    
    if (name.includes('wahl') || name.includes('tondeuse')) {
      return {
        color: '#3498A0',
        icon: '✂️',
        text: 'Tondeuse',
        category: 'Professionnel'
      };
    }
    
    if (name.includes('dyson') || name.includes('seche')) {
      return {
        color: '#E74C3C',
        icon: '💨',
        text: 'Sèche-cheveux',
        category: 'Professionnel'
      };
    }
    
    if (name.includes('brosse') || name.includes('accessoire')) {
      return {
        color: '#9B59B6',
        icon: '🪮',
        text: 'Accessoire',
        category: 'Professionnel'
      };
    }
    
    if (name.includes('fauteuil') || name.includes('equipement')) {
      return {
        color: '#2ECC71',
        icon: '🪑',
        text: 'Équipement',
        category: 'Professionnel'
      };
    }
    
    // Configuration par catégorie
    switch (category) {
      case 'lisseurs':
        return {
          color: '#F399B9',
          icon: '💇',
          text: 'Lisseur',
          category: 'Professionnel'
        };
      case 'tondeuses':
        return {
          color: '#3498A0',
          icon: '✂️',
          text: 'Tondeuse',
          category: 'Professionnel'
        };
      case 'seche-cheveux':
        return {
          color: '#E74C3C',
          icon: '💨',
          text: 'Sèche-cheveux',
          category: 'Professionnel'
        };
      case 'accessoires':
        return {
          color: '#9B59B6',
          icon: '🪮',
          text: 'Accessoire',
          category: 'Professionnel'
        };
      case 'equipements':
        return {
          color: '#2ECC71',
          icon: '🪑',
          text: 'Équipement',
          category: 'Professionnel'
        };
      default:
        return {
          color: '#F399B9',
          icon: '💇',
          text: 'Produit',
          category: 'Professionnel'
        };
    }
  };

  const placeholderConfig = getPlaceholderConfig();

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Si l'image est chargée avec succès, afficher l'image
  if (imageLoaded && !imageError) {
    return (
      <ImageContainer size={size}>
        <StyledImage
          src={imageToUse.url}
          alt={imageToUse.alt}
          loaded={true}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      </ImageContainer>
    );
  }

  // Sinon, afficher le placeholder
  return (
    <ImageContainer size={size}>
      <StyledImage
        src={imageToUse.url}
        alt={imageToUse.alt}
        loaded={false}
        onLoad={handleImageLoad}
        onError={handleImageError}
      />
      <Placeholder 
        color={placeholderConfig.color} 
        loaded={imageLoaded && !imageError}
        size={size}
      >
        <Icon size={size}>{placeholderConfig.icon}</Icon>
        <Text size={size}>{placeholderConfig.text}</Text>
        <Category size={size}>{placeholderConfig.category}</Category>
      </Placeholder>
    </ImageContainer>
  );
};

export default ProductImage;
