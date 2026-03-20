import { useState } from 'react';
import { useAppState } from '../../state/AppStateContext';

export const useLoginLogic = () => {
  const { login } = useAppState();
  const [email, setEmail] = useState('driver@instasupply.ca');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    setError('');
    try {
      setLoading(true);
      await login(email.trim(), password);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to login. Try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    password,
    error,
    loading,
    setEmail,
    setPassword,
    onLogin,
  };
};

