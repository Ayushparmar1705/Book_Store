import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from '../../../User/Component/Loading';

export default function Deleteuser() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function deleteAccount() {
      try {
        await fetch(`http://localhost:8080/delete-user-account/${id}`, {
          method: 'DELETE',
        });
      } catch (e) {
        console.error(e);
      } finally {
        navigate('/admin/all-users');
      }
    }
    deleteAccount();
  }, [id, navigate]);

  return <Loading />;
}
