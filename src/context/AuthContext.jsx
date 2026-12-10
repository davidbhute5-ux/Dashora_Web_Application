import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const storageKey = 'dashora-auth-v1';
const passwordIterations = 210_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[6-9]\d{9}$/;

function isStoredAccount(account) {
  return account &&
    typeof account.id === 'string' &&
    typeof account.name === 'string' &&
    typeof account.email === 'string' &&
    typeof account.phone === 'string' &&
    typeof account.address === 'string' &&
    typeof account.createdAt === 'string' &&
    /^[\da-f]{32}$/i.test(account.passwordSalt) &&
    /^[\da-f]{64}$/i.test(account.passwordHash);
}

function readAuthState() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) {
      return { users: [], currentUserId: null, storageError: '' };
    }

    const parsed = JSON.parse(saved);
    if (
      parsed?.version !== 1 ||
      !Array.isArray(parsed.users) ||
      parsed.users.some((account) => !isStoredAccount(account)) ||
      (parsed.currentUserId !== null && typeof parsed.currentUserId !== 'string')
    ) {
      throw new Error('The saved account data has an unexpected format.');
    }

    const currentUserId = parsed.users.some((account) => account.id === parsed.currentUserId)
      ? parsed.currentUserId
      : null;
    return { users: parsed.users, currentUserId, storageError: '' };
  } catch (error) {
    console.error('Could not read the saved Dashora account data.', error);
    return {
      users: [],
      currentUserId: null,
      storageError: 'Saved account data could not be read. Clear Dashora site data in this browser to continue.',
    };
  }
}

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
  return Uint8Array.from(hex.match(/.{2}/g), (byte) => Number.parseInt(byte, 16));
}

function requireSecureCrypto() {
  if (!globalThis.crypto?.subtle || !globalThis.crypto?.getRandomValues) {
    throw new Error('Secure password hashing is unavailable in this browser. Open Dashora on localhost or a secure connection.');
  }
}

async function derivePasswordHash(password, salt) {
  requireSecureCrypto();
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(salt),
      iterations: passwordIterations,
      hash: 'SHA-256',
    },
    key,
    256,
  );
  return bytesToHex(new Uint8Array(derivedBits));
}

function matchesHash(actual, expected) {
  if (actual.length !== expected.length) return false;
  let difference = 0;
  for (let index = 0; index < actual.length; index += 1) {
    difference |= actual.charCodeAt(index) ^ expected.charCodeAt(index);
  }
  return difference === 0;
}

function publicProfile(account) {
  if (!account) return null;
  const { id, name, email, phone, address, createdAt } = account;
  return { id, name, email, phone, address, createdAt };
}

function validateProfile({ name, phone }) {
  if (name.trim().length < 2 || name.trim().length > 60) {
    throw new Error('Name must be between 2 and 60 characters.');
  }
  if (!phonePattern.test(phone.trim())) {
    throw new Error('Enter a valid 10-digit Indian mobile number.');
  }
}

function validatePassword(password) {
  return password.length >= 8 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password);
}

export function AuthProvider({ children }) {
  const [state, setState] = useState(readAuthState);
  const account = state.users.find((user) => user.id === state.currentUserId);
  const user = useMemo(() => publicProfile(account), [account]);

  function persist(users, currentUserId) {
    if (state.storageError) {
      throw new Error(state.storageError);
    }

    const nextState = { version: 1, users, currentUserId };
    localStorage.setItem(storageKey, JSON.stringify(nextState));
    setState({ ...nextState, storageError: '' });
  }

  async function register({ name, email, phone, password }) {
    if (state.storageError) throw new Error(state.storageError);
    validateProfile({ name, phone });

    const normalizedEmail = email.trim().toLowerCase();
    if (!emailPattern.test(normalizedEmail)) {
      throw new Error('Enter a valid email address.');
    }
    if (state.users.some((existing) => existing.email === normalizedEmail)) {
      throw new Error('An account with this email already exists. Sign in instead.');
    }
    if (!validatePassword(password)) {
      throw new Error('Use at least 8 characters with uppercase, lowercase, and a number.');
    }

    requireSecureCrypto();
    const saltBytes = crypto.getRandomValues(new Uint8Array(16));
    const passwordSalt = bytesToHex(saltBytes);
    const passwordHash = await derivePasswordHash(password, passwordSalt);
    const newAccount = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      address: '',
      passwordSalt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    persist([...state.users, newAccount], newAccount.id);
    return publicProfile(newAccount);
  }

  async function signIn({ email, password }) {
    if (state.storageError) throw new Error(state.storageError);
    const normalizedEmail = email.trim().toLowerCase();
    const savedAccount = state.users.find((existing) => existing.email === normalizedEmail);
    if (!savedAccount) {
      throw new Error('Email or password is incorrect.');
    }

    const passwordHash = await derivePasswordHash(password, savedAccount.passwordSalt);
    if (!matchesHash(passwordHash, savedAccount.passwordHash)) {
      throw new Error('Email or password is incorrect.');
    }

    persist(state.users, savedAccount.id);
    return publicProfile(savedAccount);
  }

  function updateProfile({ name, phone, address }) {
    if (state.storageError) throw new Error(state.storageError);
    const currentAccount = state.users.find((existing) => existing.id === state.currentUserId);
    if (!currentAccount) throw new Error('Sign in again before updating your profile.');
    validateProfile({ name, phone });
    if (address.trim().length > 240) {
      throw new Error('Delivery address must be 240 characters or fewer.');
    }

    const updatedAccount = {
      ...currentAccount,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    };
    persist(
      state.users.map((existing) => existing.id === updatedAccount.id ? updatedAccount : existing),
      updatedAccount.id,
    );
    return publicProfile(updatedAccount);
  }

  function signOut() {
    if (state.storageError) throw new Error(state.storageError);
    persist(state.users, null);
  }

  const value = useMemo(
    () => ({ user, storageError: state.storageError, register, signIn, updateProfile, signOut }),
    [user, state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return context;
}
