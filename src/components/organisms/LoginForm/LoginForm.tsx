import { useState, type FormEvent } from 'react';
import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import { Button } from '../../atoms/Button/Button';

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) { setError('Bitte E-Mail-Adresse eingeben.'); return; }
    if (!password.trim()) { setError('Bitte Passwort eingeben.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Bitte eine gültige E-Mail-Adresse eingeben.'); return;
    }

    onSubmit(email.trim(), password);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <p className="text-xs mb-1" style={{ color: 'var(--ui-text-3)' }}>
        Melden Sie sich mit Ihren Zugangsdaten an. (Demo: beliebige E-Mail und Passwort)
      </p>

      {error && (
        <div
          className="text-xs px-3 py-2 rounded-lg border"
          style={{
            background: 'rgba(239,68,68,0.08)',
            borderColor: 'rgba(239,68,68,0.25)',
            color: '#f87171',
          }}
        >
          {error}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div>
          <Label htmlFor="login-email">E-Mail-Adresse</Label>
          <Input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="max.mustermann@example.de"
            autoComplete="email"
          />
        </div>
        <div>
          <Label htmlFor="login-password">Passwort</Label>
          <Input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </div>
      </div>

      <Button type="submit" variant="primary" size="md" className="w-full justify-center mt-1">
        Anmelden
      </Button>
    </form>
  );
}
