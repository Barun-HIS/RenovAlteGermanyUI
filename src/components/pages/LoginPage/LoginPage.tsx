import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthTemplate } from '../../templates/AuthTemplate/AuthTemplate';
import { LoginForm } from '../../organisms/LoginForm/LoginForm';
import { useAuth } from '../../../hooks/useAuth';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) navigate('/projects', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleSubmit = (email: string, password: string) => {
    login(email, password);
    navigate('/projects', { replace: true });
  };

  return (
    <AuthTemplate>
      <LoginForm onSubmit={handleSubmit} />
    </AuthTemplate>
  );
}
