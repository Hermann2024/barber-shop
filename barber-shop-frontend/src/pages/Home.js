import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaStar, FaShoppingCart, FaArrowRight } from 'react-icons/fa';
import axios from 'axios';
import ProductImage from '../components/ProductImage';

const HomeContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const HeroSection = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: white;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
`;

const HeroSubtitle = styled.p`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #ff6b6b;
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);

  &:hover {
    background: #ff5252;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
  }
`;

const ProductsSection = styled.div`
  padding: 4rem 2rem;
  background: #f8f9fa;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #2c3e50;
  font-weight: 700;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  }
`;

const ProductImageStyled = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
`;

const ProductName = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 600;
`;

const ProductBrand = styled.p`
  color: #7f8c8d;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #e74c3c;
  margin-bottom: 1rem;
`;

const ProductRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Stars = styled.div`
  color: #f39c12;
`;

const ProductActions = styled.div`
  display: flex;
  gap: 1rem;
`;

const AddToCartButton = styled.button`
  background: #3498db;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #2980b9;
    transform: translateY(-2px);
  }
`;

const ViewDetailsButton = styled(Link)`
  background: transparent;
  color: #3498db;
  border: 2px solid #3498db;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #3498db;
    color: white;
    transform: translateY(-2px);
  }
`;

const CategoriesSection = styled.div`
  padding: 4rem 2rem;
  background: white;
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const CategoryCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 600;
`;

const CategoryDescription = styled.p`
  opacity: 0.9;
  margin-bottom: 1rem;
`;

const CategoryLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    text-decoration: underline;
  }
`;

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        // Prendre les 6 premiers produits comme produits vedettes
        setFeaturedProducts(response.data.slice(0, 6));
        setLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des produits:', error);
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  if (loading) {
    return (
      <HomeContainer>
        <div style={{ textAlign: 'center', padding: '4rem', color: 'white' }}>
          Chargement...
        </div>
      </HomeContainer>
    );
  }

  return (
    <HomeContainer>
      <HeroSection>
        <HeroTitle>BarberShop Pro</HeroTitle>
        <HeroSubtitle>
          L'excellence professionnelle pour vos outils de coiffure
        </HeroSubtitle>
        <CTAButton to="/products">
          Découvrir nos produits
          <FaArrowRight />
        </CTAButton>
      </HeroSection>

      <ProductsSection>
        <SectionTitle>Produits Vedettes</SectionTitle>
        <ProductsGrid>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id}>
              <ProductImage product={product} />
              <ProductInfo>
                <ProductName>{product.name}</ProductName>
                <ProductBrand>{product.brand} - {product.model}</ProductBrand>
                <ProductPrice>{product.price.toFixed(2)} €</ProductPrice>
                <ProductRating>
                  <Stars>
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </Stars>
                  <span>(4.5)</span>
                </ProductRating>
                <ProductActions>
                  <AddToCartButton>
                    <FaShoppingCart />
                    Ajouter
                  </AddToCartButton>
                  <ViewDetailsButton to={`/product/${product.id}`}>
                    Voir détails
                  </ViewDetailsButton>
                </ProductActions>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
      </ProductsSection>

      <CategoriesSection>
        <SectionTitle>Nos Catégories</SectionTitle>
        <CategoriesGrid>
          <CategoryCard>
            <CategoryTitle>Lisseurs Professionnels</CategoryTitle>
            <CategoryDescription>
              Des lisseurs haute technologie pour des résultats parfaits
            </CategoryDescription>
            <CategoryLink to="/products?category=lisseurs">
              Explorer
              <FaArrowRight />
            </CategoryLink>
          </CategoryCard>

          <CategoryCard>
            <CategoryTitle>Tondeuses de Précision</CategoryTitle>
            <CategoryDescription>
              Tondeuses professionnelles pour des coupes impeccables
            </CategoryDescription>
            <CategoryLink to="/products?category=tondeuses">
              Explorer
              <FaArrowRight />
            </CategoryLink>
          </CategoryCard>

          <CategoryCard>
            <CategoryTitle>Accessoires Pro</CategoryTitle>
            <CategoryDescription>
              Ciseaux, peignes et outils de qualité professionnelle
            </CategoryDescription>
            <CategoryLink to="/products?category=accessoires">
              Explorer
              <FaArrowRight />
            </CategoryLink>
          </CategoryCard>

          <CategoryCard>
            <CategoryTitle>Sèche-cheveux</CategoryTitle>
            <CategoryDescription>
              Sèche-cheveux professionnels haute performance
            </CategoryDescription>
            <CategoryLink to="/products?category=accessoires">
              Explorer
              <FaArrowRight />
            </CategoryLink>
          </CategoryCard>
        </CategoriesGrid>
      </CategoriesSection>
    </HomeContainer>
  );
};

export default Home;
