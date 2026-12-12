import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loading from './Loading';

export default function Cartpage() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate('/user-cart', { replace: true });
  }, [navigate]);
  return <Loading />;
}
