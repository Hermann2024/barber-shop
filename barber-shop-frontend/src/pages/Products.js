import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { FaStar, FaShoppingCart, FaFilter, FaSearch, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import ProductImage from '../components/ProductImage';

const ProductsContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 2rem;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const PageTitle = styled.h1`
  font-size: 3rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const PageSubtitle = styled.p`
  font-size: 1.2rem;
  color: #7f8c8d;
  max-width: 600px;
  margin: 0 auto;
`;

const FiltersSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 15px;
  margin-bottom: 3rem;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
`;

const FiltersTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  color: #2c3e50;
`;

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const FilterGroup = styled.div``;

const FilterLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2c3e50;
`;

const FilterSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const SearchBox = styled.div`
  position: relative;
  grid-column: 1 / -1;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const SearchIcon = styled(FaSearch)`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #7f8c8d;
`;

const ClearFiltersButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #c0392b;
    transform: translateY(-2px);
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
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

const ProductStock = styled.div`
  color: ${props => props.inStock ? '#27ae60' : '#e74c3c'};
  font-weight: 600;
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
  flex: 1;

  &:hover {
    background: #2980b9;
    transform: translateY(-2px);
  }

  &:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
    transform: none;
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
  justify-content: center;

  &:hover {
    background: #3498db;
    color: white;
    transform: translateY(-2px);
  }
`;

const NoProductsMessage = styled.div`
  text-align: center;
  padding: 4rem;
  color: #7f8c8d;
  font-size: 1.2rem;
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 4rem;
  color: #7f8c8d;
  font-size: 1.2rem;
`;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    search: searchParams.get('search') || '',
    minPrice: '',
    maxPrice: ''
  });

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        setProducts(response.data);
        setFilteredProducts(response.data);
        
        // Extraire les catégories et marques uniques
        const uniqueCategories = [...new Set(response.data.map(p => p.category))];
        const uniqueBrands = [...new Set(response.data.map(p => p.brand))];
        
        setCategories(uniqueCategories);
        setBrands(uniqueBrands);
        setLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des produits:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, products]);

  const applyFilters = () => {
    let filtered = [...products];

    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    if (filters.brand) {
      filtered = filtered.filter(p => p.brand === filters.brand);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.brand.toLowerCase().includes(searchLower)
      );
    }

    if (filters.minPrice) {
      filtered = filtered.filter(p => p.price >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.price <= parseFloat(filters.maxPrice));
    }

    setFilteredProducts(filtered);
    
    // Mettre à jour les paramètres d'URL
    const newParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) newParams.set(key, value);
    });
    setSearchParams(newParams);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      brand: '',
      search: '',
      minPrice: '',
      maxPrice: ''
    });
    setSearchParams({});
  };

  const addToCart = (product) => {
    // TODO: Implémenter l'ajout au panier
    console.log('Ajouter au panier:', product);
  };

  if (loading) {
    return (
      <ProductsContainer>
        <LoadingMessage>Chargement des produits...</LoadingMessage>
      </ProductsContainer>
    );
  }

  return (
    <ProductsContainer>
      <PageHeader>
        <PageTitle>Nos Produits</PageTitle>
        <PageSubtitle>
          Découvrez notre sélection complète d'outils professionnels pour coiffeurs
        </PageSubtitle>
      </PageHeader>

      <FiltersSection>
        <FiltersTitle>
          <FaFilter />
          Filtres et Recherche
        </FiltersTitle>
        
        <FiltersGrid>
          <SearchBox>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Rechercher un produit..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </SearchBox>

          <FilterGroup>
            <FilterLabel>Catégorie</FilterLabel>
            <FilterSelect
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">Toutes les catégories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Marque</FilterLabel>
            <FilterSelect
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
            >
              <option value="">Toutes les marques</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Prix minimum (€)</FilterLabel>
            <FilterSelect
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', e.target.value)}
            >
              <option value="">Aucun minimum</option>
              <option value="50">50€</option>
              <option value="100">100€</option>
              <option value="200">200€</option>
              <option value="300">300€</option>
            </FilterSelect>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Prix maximum (€)</FilterLabel>
            <FilterSelect
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
            >
              <option value="">Aucun maximum</option>
              <option value="100">100€</option>
              <option value="200">200€</option>
              <option value="300">300€</option>
              <option value="400">400€</option>
            </FilterSelect>
          </FilterGroup>
        </FiltersGrid>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <ClearFiltersButton onClick={clearFilters}>
            <FaTimes />
            Effacer tous les filtres
          </ClearFiltersButton>
        </div>
      </FiltersSection>

      {filteredProducts.length === 0 ? (
        <NoProductsMessage>
          Aucun produit ne correspond à vos critères de recherche.
        </NoProductsMessage>
      ) : (
        <>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>
              {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
            </p>
          </div>

          <ProductsGrid>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id}>
                <ProductImage product={product} />
                <ProductInfo>
                  <ProductName>{product.name}</ProductName>
                  <ProductBrand>{product.brand} - {product.model}</ProductBrand>
                  <ProductPrice>{product.price.toFixed(2)} €</ProductPrice>
                  <ProductStock inStock={product.stockQuantity > 0}>
                    {product.stockQuantity > 0 
                      ? `En stock (${product.stockQuantity})` 
                      : 'Rupture de stock'
                    }
                  </ProductStock>
                  <ProductRating>
                    <Stars>
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </Stars>
                    <span>(4.5)</span>
                  </ProductRating>
                  <ProductActions>
                    <AddToCartButton
                      onClick={() => addToCart(product)}
                      disabled={product.stockQuantity === 0}
                    >
                      <FaShoppingCart />
                      {product.stockQuantity > 0 ? 'Ajouter' : 'Indisponible'}
                    </AddToCartButton>
                    <ViewDetailsButton to={`/product/${product.id}`}>
                      Détails
                    </ViewDetailsButton>
                  </ProductActions>
                </ProductInfo>
              </ProductCard>
            ))}
          </ProductsGrid>
        </>
      )}
    </ProductsContainer>
  );
};

export default Products;
