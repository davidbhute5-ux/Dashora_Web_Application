import { useState } from 'react';
import { ArrowLeft, ArrowRight, Clock3, Leaf, ShieldCheck } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthDemoNotice from '../components/AuthDemoNotice.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[6-9]\d{9}$/;

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { user, storageError, register, signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/profile" replace />;

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
  }

  function validateForm() {
    if (!emailPattern.test(form.email.trim())) {
      return 'Enter a valid email address.';
    }
    if (!form.password) {
      return 'Enter your password.';
    }
    if (!isRegister) return '';
    if (form.name.trim().length < 2 || form.name.trim().length > 60) {
      return 'Name must be between 2 and 60 characters.';
    }
    if (!phonePattern.test(form.phone.trim())) {
      return 'Enter a valid 10-digit Indian mobile number.';
    }
    if (form.password.length < 8 || !/[a-z]/.test(form.password) || !/[A-Z]/.test(form.password) || !/\d/.test(form.password)) {
      return 'Use at least 8 characters with uppercase, lowercase, and a number.';
    }
    if (form.password !== form.confirmPassword) {
      return 'Your passwords do not match.';
    }
    return '';
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      if (isRegister) {
        await register(form);
      } else {
        await signIn({ email: form.email, password: form.password });
      }

      const returnPath = location.state?.from?.pathname;
      const destination = returnPath && !['/signin', '/register'].includes(returnPath)
        ? returnPath
        : '/profile';
      navigate(destination, { replace: true });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'We could not complete that request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="account-page page-width">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to the good stuff</Link>
      <div className="auth-layout">
        <aside className="auth-story">
          <span className="auth-story-kicker"><span /> FRESHNESS MEETS YOU</span>
          <h1>{isRegister ? <>A little more<br />Dashora in<br /><em>your day.</em></> : <>Good things<br />are better<br /><em>with you.</em></>}</h1>
          <p>Save your details, make checkout a breeze, and keep your neighbourhood favourites close.</p>
          <div className="auth-benefits">
            <span><Clock3 size={16} /> Your details, ready when you are</span>
            <span><Leaf size={16} /> A smoother way to shop local</span>
            <span><ShieldCheck size={16} /> Your account, on this device</span>
          </div>
          <span className="auth-story-stamp">GOOD<br />THINGS<br /><b>LIVE HERE</b></span>
        </aside>
        <section className="auth-panel">
          <span className="eyebrow section-eyebrow">{isRegister ? 'JOIN THE NEIGHBOURHOOD' : 'WELCOME BACK, FRIEND'}</span>
          <h2>{isRegister ? 'Create your account' : 'Sign in to Dashora'}</h2>
          <p className="auth-intro">{isRegister ? 'A few details and you’re right at home.' : 'Your favourites are right where you left them.'}</p>

          <form className="account-form" onSubmit={handleSubmit} noValidate>
            {isRegister && (
              <>
                <label className="account-field" htmlFor="auth-name">Full name
                  <input id="auth-name" name="name" autoComplete="name" maxLength="60" placeholder="e.g. Aanya Sharma" value={form.name} onChange={updateField} required />
                </label>
              </>
            )}
            <label className="account-field" htmlFor="auth-email">Email address
              <input id="auth-email" name="email" type="email" autoComplete="email" maxLength="254" placeholder="you@example.com" value={form.email} onChange={updateField} required />
            </label>
            {isRegister && (
              <label className="account-field" htmlFor="auth-phone">Mobile number
                <span className="account-phone-input"><span>🇮🇳 +91</span><input id="auth-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength="10" placeholder="10-digit number" value={form.phone} onChange={updateField} required /></span>
              </label>
            )}
            <label className="account-field" htmlFor="auth-password">Password
              <input id="auth-password" name="password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} maxLength="128" placeholder={isRegister ? 'Create a strong password' : 'Enter your password'} value={form.password} onChange={updateField} required />
            </label>
            {isRegister && (
              <label className="account-field" htmlFor="auth-confirm-password">Confirm password
                <input id="auth-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" maxLength="128" placeholder="Type your password again" value={form.confirmPassword} onChange={updateField} required />
                <small className="field-hint">At least 8 characters, with uppercase, lowercase, and a number.</small>
              </label>
            )}
            {storageError && <p className="form-error" role="alert">{storageError}</p>}
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-lime account-submit" type="submit" disabled={submitting || Boolean(storageError)}>
              {submitting ? 'One moment…' : isRegister ? 'Create my account' : 'Sign in'} <ArrowRight size={17} />
            </button>
          </form>

          <AuthDemoNotice />
          <p className="auth-switch">
            {isRegister ? 'Already have a Dashora account?' : 'New to Dashora?'}{' '}
            <Link to={isRegister ? '/signin' : '/register'} state={location.state}>
              {isRegister ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
