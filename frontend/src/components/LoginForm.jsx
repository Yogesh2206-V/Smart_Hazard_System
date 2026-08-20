import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { login, register } from '../services/api';

export default function LoginForm({ mode, onSuccess, portal = 'user' }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isRegister = mode === 'register';
  const isAdminPortal = portal === 'admin';

  const updateField = (field, value) => {
    setError('');
    setForm(current => ({ ...current, [field]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { data } = await (isRegister ? register(form) : login(form));
      const isAdmin = String(data.user?.role || '').toLowerCase() === 'admin';
      if (isAdminPortal && !isAdmin) {
        setError('This account does not have administrator access. Please use the user sign-in.');
        return;
      }
      if (!isAdminPortal && isAdmin) {
        setError('Administrator account detected. Please use the administrator sign-in.');
        return;
      }
      onSuccess(data);
    } catch (exception) {
      setError(exception.response?.data?.message || 'Unable to reach server.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <main className="auth">
        <section className="hero">
          <p>EARLY WARNING · COORDINATED RESPONSE</p>
          <h1>Safety starts with<br /><em>knowing sooner.</em></h1>
          <span>Flood · Fire · Cyclone · Heatwave</span>
        </section>
        <section className="card">
          <p>SMART MULTI-HAZARD</p>
          <h2>{isRegister ? 'Create account' : isAdminPortal ? 'Administrator sign in' : 'Welcome back'}</h2>
          {isAdminPortal && <p className="auth-portal-note">Restricted to authorised operations staff.</p>}
          <form onSubmit={submit}>
            {isRegister && <input required value={form.name} placeholder="Full name" onChange={event => updateField('name', event.target.value)} />}
            <input type="email" required value={form.email} placeholder="Email address" onChange={event => updateField('email', event.target.value)} />
            <div className="password-field">
              <input type={showPassword ? 'text' : 'password'} minLength="8" required value={form.password} placeholder="Password (minimum 8 characters)" onChange={event => updateField('password', event.target.value)} />
              <button className="password-toggle" type="button" onClick={() => setShowPassword(current => !current)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {error && <small>{error}</small>}
            <button disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : isAdminPortal ? 'Sign in as admin' : 'Sign in'}</button>
          </form>
          {isRegister ? <Link to="/login">Already registered? Sign in</Link> : <div className="auth-links"><Link to={isAdminPortal ? '/login' : '/register'}>{isAdminPortal ? 'Sign in as a user' : "Don't have an account? Create one"}</Link><Link to={isAdminPortal ? '/login' : '/admin/login'}>{isAdminPortal ? 'Back to user sign-in' : 'Administrator sign-in'}</Link></div>}
        </section>
      </main>
    </div>
  );
}
