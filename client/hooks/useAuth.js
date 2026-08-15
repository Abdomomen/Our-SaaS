import { loginUser, registerUser } from '../services/auth.services';
import { useState } from 'react';

export const useAuth = (requestType) => {
  const [loading, setLoaidng] = useState(null);
  const [error, setError] = useState(null);

  const sendData = async (data) => {
    try {
      setLoaidng(true);
      setError(false);

      if (requestType === 'register') {
        return await registerUser(data);
      }

      if (requestType === 'login') {
        return await loginUser(data);
      }
    } catch (err) {
      setLoaidng(false);
      setError(err);
      console.log(error);
    }
  };

  return { sendData, error, loading };
};
