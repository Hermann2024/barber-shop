import React from 'react';
import styled from 'styled-components';
import { FaUser, FaCog, FaHistory } from 'react-icons/fa';

const ProfileContainer = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 2rem;
`;

const Profile = () => {
  return (
    <ProfileContainer>
      <h1>👤 Mon Profil</h1>
      <p>Page en cours de développement...</p>
    </ProfileContainer>
  );
};

export default Profile;
