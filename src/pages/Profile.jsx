import { useState } from 'react';
import { ArrowLeft, ArrowRight, LogOut, MapPin, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthDemoNotice from '../components/AuthDemoNotice.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const phonePattern = /^[6-9]\d{9}$/;

export default function Profile() {
  const { user, storageError, updateProfile, signOut } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => ({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  }));
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
    setSaved('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2 || form.name.trim().length > 60) {
      setError('Name must be between 2 and 60 characters.');
      return;
    }
    if (!phonePattern.test(form.phone.trim())) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (form.address.trim().length > 240) {
      setError('Delivery address must be 240 characters or fewer.');
      return;
    }

    try {
      updateProfile(form);
      setSaved('Your profile has been updated.');
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'We could not save your profile. Please try again.');
    }
  }

  function handleSignOut() {
    try {
      signOut();
      navigate('/', { replace: true });
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : 'We could not sign you out. Please try again.');
    }
  }

  return (
    <main className="account-page page-width">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to the good stuff</Link>
      <div className="profile-layout">
        <aside className="profile-aside">
          <span className="profile-avatar">{user?.name.charAt(0).toUpperCase()}</span>
          <span className="eyebrow">YOUR DASHORA PROFILE</span>
          <h1>Hi, {user?.name.split(' ')[0]}.</h1>
          <p>Your little corner of Dashora is ready whenever you are.</p>
          <div className="profile-meta"><UserRound size={15} /><span>Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : 'today'}</span></div>
          <Link className="profile-shop-link" to="/">Back to shopping <ArrowRight size={15} /></Link>
        </aside>
        <section className="profile-panel">
          <div className="profile-heading"><div><span className="eyebrow section-eyebrow">THE DETAILS THAT MAKE IT YOURS</span><h2>Customer profile</h2></div><button className="profile-signout" type="button" onClick={handleSignOut}><LogOut size={15} /> Sign out</button></div>
          {storageError && <p className="form-error" role="alert">{storageError}</p>}
          <form className="account-form profile-form" onSubmit={handleSubmit} noValidate>
            <label className="account-field" htmlFor="profile-name">Full name
              <input id="profile-name" name="name" autoComplete="name" maxLength="60" value={form.name} onChange={updateField} required />
            </label>
            <label className="account-field" htmlFor="profile-email">Email address
              <input id="profile-email" type="email" value={user?.email || ''} readOnly aria-describedby="profile-email-note" />
              <small id="profile-email-note" className="field-hint">Your sign-in email can’t be changed in this demo.</small>
            </label>
            <label className="account-field" htmlFor="profile-phone">Mobile number
              <span className="account-phone-input"><span>🇮🇳 +91</span><input id="profile-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength="10" value={form.phone} onChange={updateField} required /></span>
            </label>
            <label className="account-field" htmlFor="profile-address">Default delivery address <span className="optional-label">Optional</span>
              <textarea id="profile-address" name="address" autoComplete="street-address" rows="3" maxLength="240" placeholder="House / flat, street, landmark, area" value={form.address} onChange={updateField} />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            {saved && <p className="profile-saved" role="status">{saved}</p>}
            <div className="profile-actions"><button className="button button-lime" type="submit" disabled={Boolean(storageError)}>Save changes <ArrowRight size={16} /></button><span><MapPin size={14} /> Used to prefill demo checkout</span></div>
          </form>
          <AuthDemoNotice />
        </section>
      </div>
    </main>
  );
}
