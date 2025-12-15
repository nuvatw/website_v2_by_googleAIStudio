import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const RequireAuth: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isLoggedIn, openLoginModal } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      openLoginModal();
      navigate('/');
    }
  }, [isLoggedIn, navigate, openLoginModal]);

  if (!isLoggedIn) {
    return null; // Render nothing while redirecting/opening modal
  }

  return children;
};