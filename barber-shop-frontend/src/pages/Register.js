import React from 'react';
import styled from 'styled-components';
import { FaUserPlus, FaEnvelope } from 'react-icons/fa';

const RegisterContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Register = () => {
  return (
    <RegisterContainer>
      <div>
        <h1>📝 Inscription</h1>
        <p>Page en cours de développement...</p>
      </div>
    </RegisterContainer>
  );
};

export default Register;
