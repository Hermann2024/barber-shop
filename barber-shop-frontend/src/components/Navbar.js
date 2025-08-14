import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';

const Nav = styled.nav`
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 1.8rem;
  font-weight: bold;
  font-family: 'Arial', sans-serif;
`;

const NavMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  
  @media (max-width: 768px) {
    display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #1e3c72;
    padding: 1rem;
    gap: 1rem;
  }
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  
  &:hover {
    color: #ffd700;
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CartIcon = styled(Link)`
  color: white;
  font-size: 1.5rem;
  position: relative;
  
  &:hover {
    color: #ffd700;
  }
`;

const CartBadge = styled.span`
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  position: absolute;
  top: -8px;
  right: -8px;
`;

const UserIcon = styled(Link)`
  color: white;
  font-size: 1.5rem;
  
  &:hover {
    color: #ffd700;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(0);
  const [isLoggedIn] = useState(false);
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  return (
    <Nav>
      <NavContainer>
        <Logo to="/">BarberShop Pro</Logo>
        
        <MobileMenuButton onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuButton>
        
        <NavMenu $isOpen={isMenuOpen}>
          <NavLink to="/" onClick={() => setIsMenuOpen(false)}>Accueil</NavLink>
          <NavLink to="/products" onClick={() => setIsMenuOpen(false)}>Produits</NavLink>
          <NavLink to="/about" onClick={() => setIsMenuOpen(false)}>À propos</NavLink>
          <NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
        </NavMenu>
        
        <NavActions>
          <CartIcon to="/cart" onClick={() => setIsMenuOpen(false)}>
            <FaShoppingCart />
            {cartCount > 0 && <CartBadge>{cartCount}</CartBadge>}
          </CartIcon>
          
          {isLoggedIn ? (
            <UserIcon to="/profile" onClick={() => setIsMenuOpen(false)}>
              <FaUser />
            </UserIcon>
          ) : (
            <NavLink to="/login" onClick={() => setIsMenuOpen(false)}>Connexion</NavLink>
          )}
        </NavActions>
      </NavContainer>
    </Nav>
  );
};

export default Navbar;
