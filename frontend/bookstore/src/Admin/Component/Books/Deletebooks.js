import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from '../../../User/Component/Loading';

export default function Deletebooks() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function deleteOneBook() {
      try {
        await fetch(`http://localhost:8080/admin/deletebooks/${id}`, {
          method: 'DELETE',
        });
      } catch (e) {
        console.error(e);
      } finally {
        navigate('/dashboard/bookslist');
      }
    }
    deleteOneBook();
  }, [id, navigate]);

  return <Loading />;
}
