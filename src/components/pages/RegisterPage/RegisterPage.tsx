import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthTemplate } from '../../templates/AuthTemplate/AuthTemplate';
import { RegisterForm } from '../../organisms/RegisterForm/RegisterForm';
import { useAuth } from '../../../hooks/useAuth';

export function RegisterPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) navigate('/projects', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleRegister = (name: string, email: string, _password: string) => {
    login(email, name);
    navigate('/projects', { replace: true });
  };

  return (
    <AuthTemplate>
      <RegisterForm onSubmit={handleRegister} />
    </AuthTemplate>
  );
}
