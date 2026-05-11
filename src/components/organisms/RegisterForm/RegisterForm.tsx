import { useState, type FormEvent } from 'react';
import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';
import { Button } from '../../atoms/Button/Button';

interface RegisterFormProps {
  onSubmit: (name: string, email: string, password: string) => void;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) { setError('Bitte vollständigen Namen eingeben.'); return; }
    if (!email.trim()) { setError('Bitte E-Mail-Adresse eingeben.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Bitte eine gültige E-Mail-Adresse eingeben.'); return;
    }
    if (password.length < 8) { setError('Passwort muss mindestens 8 Zeichen lang sein.'); return; }
    if (password !== confirm) { setError('Passwörter stimmen nicht überein.'); return; }

    onSubmit(name.trim(), email.trim(), password);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <p className="text-xs mb-1" style={{ color: 'var(--ui-text-3)' }}>
        Konto erstellen und sofort loslegen. (Demo: alle Felder akzeptieren beliebige Eingaben)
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
          <Label htmlFor="reg-name">Vollständiger Name</Label>
          <Input
            id="reg-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Max Mustermann"
            autoComplete="name"
          />
        </div>
        <div>
          <Label htmlFor="reg-email">E-Mail-Adresse</Label>
          <Input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="max.mustermann@example.de"
            autoComplete="email"
          />
        </div>
        <div>
          <Label htmlFor="reg-password">Passwort</Label>
          <Input
            id="reg-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mindestens 8 Zeichen"
            autoComplete="new-password"
          />
        </div>
        <div>
          <Label htmlFor="reg-confirm">Passwort bestätigen</Label>
          <Input
            id="reg-confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Passwort wiederholen"
            autoComplete="new-password"
          />
        </div>
      </div>

      <Button type="submit" variant="primary" size="md" className="w-full justify-center mt-1">
        Konto erstellen
      </Button>
    </form>
  );
}
