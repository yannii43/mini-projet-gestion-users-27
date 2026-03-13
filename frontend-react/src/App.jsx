// src/App.jsx
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000';

const styles = {
  page: {
    minHeight: '100vh',
    width: '100vw',
    background:
      'radial-gradient(circle at top left, #ffb34722, transparent 55%), radial-gradient(circle at bottom right, #833ab422, #000000 60%)',
    color: '#fff',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    boxSizing: 'border-box',
  },
  inner: {
    width: '100%',
    maxWidth: 1200,
    display: 'flex',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: 'rgba(10,10,10,0.95)',
    borderRadius: 26,
    padding: 24,
    boxShadow: '0 18px 45px rgba(0,0,0,0.7)',
    border: '1px solid rgba(255,255,255,0.06)',
    backdropFilter: 'blur(18px)',
    position: 'relative',
    zIndex: 1,
    boxSizing: 'border-box',
  },
  cardWide: {
    width: '100%',
    maxWidth: 1100,
    backgroundColor: 'rgba(10,10,10,0.95)',
    borderRadius: 26,
    padding: 24,
    boxShadow: '0 18px 45px rgba(0,0,0,0.7)',
    border: '1px solid rgba(255,255,255,0.06)',
    backdropFilter: 'blur(18px)',
    position: 'relative',
    zIndex: 1,
    boxSizing: 'border-box',
  },
  title: {
    fontSize: 26,
    fontWeight: 700,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#aaa',
    marginBottom: 24,
  },
  fieldLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  inputWrapper: {
    position: 'relative',
    width: '100%',
    marginBottom: 16,
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.07)',
    backgroundColor: 'rgba(15,17,25,0.95)',
    color: '#fff',
    fontSize: 14,
    outline: 'none',
  },
  eyeButton: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'transparent',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    fontSize: 16,
  },
  btnPrimary: {
    width: '100%',
    padding: '10px 16px',
    borderRadius: 999,
    border: 'none',
    background: 'linear-gradient(90deg, #ffb347, #ff6a88, #c238ff)',
    color: '#fff',
    fontWeight: 600,
    fontSize: 15,
    cursor: 'pointer',
    marginTop: 8,
  },
  btnSecondary: {
    padding: '8px 14px',
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.15)',
    backgroundColor: 'rgba(15,17,25,0.95)',
    color: '#fff',
    fontSize: 13,
    cursor: 'pointer',
  },
  btnLogout: {
    padding: '6px 14px',
    borderRadius: 999,
    border: 'none',
    backgroundColor: '#ff4b5c',
    color: '#fff',
    fontSize: 13,
    cursor: 'pointer',
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 13,
    marginTop: 4,
  },
  successText: {
    color: '#4cd964',
    fontSize: 13,
    marginTop: 4,
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  usersList: {
    marginTop: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  userItem: {
    padding: '10px 14px',
    borderRadius: 14,
    backgroundColor: 'rgba(18,18,18,0.9)',
    border: '1px solid rgba(255,255,255,0.06)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    fontSize: 13,
  },
  badgeRole: {
    padding: '4px 10px',
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  searchRow: {
    marginTop: 8,
    display: 'flex',
    gap: 8,
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    padding: '8px 12px',
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(15,17,25,0.95)',
    color: '#fff',
    fontSize: 13,
    outline: 'none',
  },
  btnSmallPrimary: {
    padding: '6px 10px',
    borderRadius: 999,
    border: 'none',
    background: 'linear-gradient(90deg, #ffb347, #ff6a88, #c238ff)',
    color: '#fff',
    fontSize: 12,
    cursor: 'pointer',
  },
  btnSmallDanger: {
    padding: '6px 10px',
    borderRadius: 999,
    border: 'none',
    backgroundColor: '#ff4b5c',
    color: '#fff',
    fontSize: 12,
    cursor: 'pointer',
  },
  btnSmallGhost: {
    padding: '6px 10px',
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.15)',
    backgroundColor: 'transparent',
    color: '#fff',
    fontSize: 12,
    cursor: 'pointer',
  },
  // Tabs login / register
  tabsRow: {
    display: 'flex',
    gap: 8,
    marginBottom: 16,
    backgroundColor: 'rgba(15,15,15,0.9)',
    padding: 4,
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.06)',
  },
  tab: {
    flex: 1,
    padding: '6px 10px',
    borderRadius: 999,
    border: 'none',
    backgroundColor: 'transparent',
    color: '#aaa',
    fontSize: 13,
    cursor: 'pointer',
  },
  tabActive: {
    background:
      'linear-gradient(90deg, rgba(255,179,71,0.9), rgba(255,106,136,0.9))',
    color: '#111',
    fontWeight: 600,
  },
  // Modal
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.75)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  modalCard: {
    width: '100%',
    maxWidth: 900,
    maxHeight: '90vh',
    overflowY: 'auto',
    backgroundColor: 'rgba(10,10,10,0.97)',
    borderRadius: 26,
    padding: 24,
    boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
    border: '1px solid rgba(255,255,255,0.08)',
    boxSizing: 'border-box',
  },
  modalHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 700,
  },
  pillClose: {
    padding: '6px 14px',
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(15,17,25,0.95)',
    color: '#fff',
    fontSize: 13,
    cursor: 'pointer',
  },
};

function App() {
  const [currentUser, setCurrentUser] = useState(null); // { id, prenom, nom, login, role }
  const [view, setView] = useState('login'); // 'login' | 'profile' | 'admin'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Onglet auth : 'login' ou 'register'
  const [authMode, setAuthMode] = useState('login');

  // Login
  const [loginForm, setLoginForm] = useState({ login: '', password: '' });
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Register
  const [registerForm, setRegisterForm] = useState({
    prenom: '',
    nom: '',
    login: '',
    password: '',
    confirmPassword: '',
  });
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] =
    useState(false);
  const [registerMessage, setRegisterMessage] = useState('');

  // Profil
  const [profileForm, setProfileForm] = useState({
    prenom: '',
    nom: '',
    login: '',
    newPassword: '',
  });
  const [showProfilePassword, setShowProfilePassword] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');

  // Admin – liste
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [adminMessage, setAdminMessage] = useState('');

  // Admin – ajout
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({
    prenom: '',
    nom: '',
    login: '',
    role: 'user',
    password: '',
  });
  const [showAddPassword, setShowAddPassword] = useState(false);

  // Admin – édition
  const [showEditModal, setShowEditModal] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [editForm, setEditForm] = useState({
    prenom: '',
    nom: '',
    login: '',
    role: 'user',
    newPassword: '',
  });
  const [showEditPassword, setShowEditPassword] = useState(false);

  // Au démarrage : récupérer l'utilisateur sauvegardé
  useEffect(() => {
    const saved = localStorage.getItem('mini-projet-user');
    if (saved) {
      try {
        const user = JSON.parse(saved);
        setCurrentUser(user);
        if (user.role === 'admin') {
          setView('admin');
          loadUsers();
        } else {
          setView('profile');
          fillProfileForm(user);
        }
      } catch {
        // rien
      }
    }
  }, []);

  function fillProfileForm(user) {
    setProfileForm({
      prenom: user.prenom || '',
      nom: user.nom || '',
      login: user.login || '',
      newPassword: '',
    });
  }

  // -------------------- Backend calls --------------------

  async function loadUsers() {
    try {
      setUsersLoading(true);
      const resp = await fetch(`${API_URL}/api/mobile/users`);
      const data = await resp.json().catch(() => []);
      if (!resp.ok) {
        throw new Error(data.error || 'Erreur lors du chargement des utilisateurs');
      }
      setUsers(data);
    } catch (e) {
      console.error(e);
      setError(e.message || 'Erreur réseau');
    } finally {
      setUsersLoading(false);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setProfileMessage('');
    setAdminMessage('');
    setRegisterMessage('');
    setLoading(true);

    try {
      const resp = await fetch(`${API_URL}/api/mobile/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok || data.success === false) {
        throw new Error(data.error || 'Login ou mot de passe invalide');
      }

      const user = data.user || data;
      setCurrentUser(user);
      localStorage.setItem('mini-projet-user', JSON.stringify(user));

      if (user.role === 'admin') {
        setView('admin');
        loadUsers();
      } else {
        setView('profile');
        fillProfileForm(user);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erreur réseau');
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError('');
    setProfileMessage('');
    setAdminMessage('');
    setRegisterMessage('');
    setLoading(true);

    if (registerForm.password !== registerForm.confirmPassword) {
      setLoading(false);
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    try {
      const body = {
        prenom: registerForm.prenom,
        nom: registerForm.nom,
        login: registerForm.login,
        password: registerForm.password,
      };

      const resp = await fetch(`${API_URL}/api/mobile/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok || data.success === false) {
        throw new Error(data.error || 'Erreur lors de la création du compte');
      }

      const user = data.user || data;

      setCurrentUser(user);
      localStorage.setItem('mini-projet-user', JSON.stringify(user));

      if (user.role === 'admin') {
        setView('admin');
        loadUsers();
      } else {
        setView('profile');
        fillProfileForm(user);
      }

      setRegisterMessage('Compte créé avec succès !');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erreur réseau');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setCurrentUser(null);
    setView('login');
    setLoginForm({ login: '', password: '' });
    setProfileMessage('');
    setAdminMessage('');
    setError('');
    setRegisterMessage('');
    localStorage.removeItem('mini-projet-user');
  }

  async function handleProfileSave(e) {
    e.preventDefault();
    if (!currentUser) return;

    setProfileMessage('');
    setError('');
    setLoading(true);

    try {
      const body = {
        prenom: profileForm.prenom,
        nom: profileForm.nom,
        login: profileForm.login,
        role: currentUser.role,
      };
      if (profileForm.newPassword && profileForm.newPassword.trim() !== '') {
        body.password = profileForm.newPassword;
      }

      const resp = await fetch(
        `${API_URL}/api/mobile/users/${currentUser.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      );

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        throw new Error(data.error || 'Erreur lors de la mise à jour');
      }

      const updatedUser = data.user || data;

      setCurrentUser(updatedUser);
      localStorage.setItem('mini-projet-user', JSON.stringify(updatedUser));
      fillProfileForm(updatedUser);
      setProfileMessage('Profil mis à jour avec succès');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erreur réseau');
    } finally {
      setLoading(false);
      setProfileForm((prev) => ({ ...prev, newPassword: '' }));
    }
  }

  async function handleCreateUser(e) {
    e.preventDefault();
    setError('');
    setAdminMessage('');
    setLoading(true);

    try {
      const resp = await fetch(`${API_URL}/api/mobile/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addForm),
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        throw new Error(data.error || 'Erreur lors de la création');
      }

      const newUser = data.user || data;

      setUsers((prev) => [...prev, newUser]);
      setShowAddModal(false);
      setAdminMessage('Utilisateur créé avec succès');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erreur réseau');
    } finally {
      setLoading(false);
    }
  }

  async function handleEditUser(e) {
    e.preventDefault();
    if (!editUserId) return;

    setError('');
    setAdminMessage('');
    setLoading(true);

    try {
      const body = {
        prenom: editForm.prenom,
        nom: editForm.nom,
        login: editForm.login,
        role: editForm.role,
      };
      if (editForm.newPassword && editForm.newPassword.trim() !== '') {
        body.password = editForm.newPassword;
      }

      const resp = await fetch(
        `${API_URL}/api/mobile/users/${editUserId}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      );

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        throw new Error(data.error || 'Erreur lors de la modification');
      }

      const updated = data.user || data;

      setUsers((prev) =>
        prev.map((u) => (u.id === updated.id ? updated : u))
      );
      setShowEditModal(false);
      setAdminMessage('Utilisateur modifié avec succès');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erreur réseau');
    } finally {
      setLoading(false);
      setEditForm((prev) => ({ ...prev, newPassword: '' }));
    }
  }

  async function handleDeleteUser(user) {
    const ok = window.confirm(
      `Tu es sûr de vouloir supprimer l'utilisateur "${user.prenom} ${user.nom}" ?`
    );
    if (!ok) return;

    setError('');
    setAdminMessage('');
    setLoading(true);
    try {
      const resp = await fetch(
        `${API_URL}/api/mobile/users/${user.id}`,
        { method: 'DELETE' }
      );

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        throw new Error(data.error || 'Erreur lors de la suppression');
      }

      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setAdminMessage('Utilisateur supprimé avec succès');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erreur réseau');
    } finally {
      setLoading(false);
    }
  }

  // -------------------- Modales admin --------------------

  function openAddModal() {
    setAddForm({
      prenom: '',
      nom: '',
      login: '',
      role: 'user',
      password: '',
    });
    setShowAddPassword(false);
    setError('');
    setAdminMessage('');
    setShowAddModal(true);
  }

  function openEditModal(user) {
    setEditUserId(user.id);
    setEditForm({
      prenom: user.prenom,
      nom: user.nom,
      login: user.login,
      role: user.role,
      newPassword: '',
    });
    setShowEditPassword(false);
    setError('');
    setAdminMessage('');
    setShowEditModal(true);
  }

  // -------------------- Renders --------------------

  function renderLoginRegisterCard() {
    return (
      <div style={styles.card}>
        <div style={styles.headerRow}>
          <div>
            <div style={styles.title}>Bienvenue</div>
            <div style={styles.subtitle}>
              Mini plateforme · Node.js · MySQL · React
            </div>
          </div>
        </div>

        {/* Onglets */}
        <div style={styles.tabsRow}>
          <button
            type="button"
            style={{
              ...styles.tab,
              ...(authMode === 'login' ? styles.tabActive : {}),
            }}
            onClick={() => {
              setAuthMode('login');
              setError('');
              setRegisterMessage('');
            }}
          >
            Se connecter
          </button>
          <button
            type="button"
            style={{
              ...styles.tab,
              ...(authMode === 'register' ? styles.tabActive : {}),
            }}
            onClick={() => {
              setAuthMode('register');
              setError('');
              setRegisterMessage('');
            }}
          >
            Créer un compte
          </button>
        </div>

        {/* Formulaire Login */}
        {authMode === 'login' && (
          <form onSubmit={handleLogin}>
            <div>
              <div style={styles.fieldLabel}>Login</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={loginForm.login}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, login: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Mot de passe</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type={showLoginPassword ? 'text' : 'password'}
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                  required
                />
                <button
                  type="button"
                  style={styles.eyeButton}
                  onClick={() => setShowLoginPassword((v) => !v)}
                >
                  {showLoginPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && <div style={styles.errorText}>{error}</div>}

            <button style={styles.btnPrimary} type="submit" disabled={loading}>
              {loading ? 'Connexion…' : 'Se connecter'}
            </button>
          </form>
        )}

        {/* Formulaire Register */}
        {authMode === 'register' && (
          <form onSubmit={handleRegister}>
            <div>
              <div style={styles.fieldLabel}>Prénom</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={registerForm.prenom}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      prenom: e.target.value,
                    })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Nom</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={registerForm.nom}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      nom: e.target.value,
                    })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Login</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={registerForm.login}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      login: e.target.value,
                    })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Mot de passe</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type={showRegisterPassword ? 'text' : 'password'}
                  value={registerForm.password}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      password: e.target.value,
                    })
                  }
                  required
                />
                <button
                  type="button"
                  style={styles.eyeButton}
                  onClick={() => setShowRegisterPassword((v) => !v)}
                >
                  {showRegisterPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Confirmer le mot de passe</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type={showRegisterConfirmPassword ? 'text' : 'password'}
                  value={registerForm.confirmPassword}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                />
                <button
                  type="button"
                  style={styles.eyeButton}
                  onClick={() =>
                    setShowRegisterConfirmPassword((v) => !v)
                  }
                >
                  {showRegisterConfirmPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {registerMessage && (
              <div style={styles.successText}>{registerMessage}</div>
            )}
            {error && <div style={styles.errorText}>{error}</div>}

            <button style={styles.btnPrimary} type="submit" disabled={loading}>
              {loading ? 'Création…' : 'Créer mon compte'}
            </button>
          </form>
        )}
      </div>
    );
  }

  function renderProfile() {
    if (!currentUser) return null;

    return (
      <div style={styles.card}>
        <div style={styles.headerRow}>
          <div>
            <div style={styles.title}>Mon espace</div>
            <div style={styles.subtitle}>
              Bonjour {currentUser.prenom || ''} 👋
            </div>
          </div>
          <button style={styles.btnLogout} onClick={handleLogout}>
            Déconnexion
          </button>
        </div>

        <div style={{ fontSize: 14, marginBottom: 16 }}>
          <div>
            <strong>Nom complet :</strong> {currentUser.prenom} {currentUser.nom}
          </div>
          <div>
            <strong>Login :</strong> {currentUser.login}
          </div>
          <div>
            <strong>Rôle :</strong> {currentUser.role}
          </div>
        </div>

        <hr
          style={{ borderColor: 'rgba(255,255,255,0.05)', margin: '16px 0' }}
        />

        <form onSubmit={handleProfileSave}>
          <div>
            <div style={styles.fieldLabel}>Prénom</div>
            <div style={styles.inputWrapper}>
              <input
                style={styles.input}
                type="text"
                value={profileForm.prenom}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, prenom: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <div style={styles.fieldLabel}>Nom</div>
            <div style={styles.inputWrapper}>
              <input
                style={styles.input}
                type="text"
                value={profileForm.nom}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, nom: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <div style={styles.fieldLabel}>Login</div>
            <div style={styles.inputWrapper}>
              <input
                style={styles.input}
                type="text"
                value={profileForm.login}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, login: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <div style={styles.fieldLabel}>Nouveau mot de passe (optionnel)</div>
            <div style={styles.inputWrapper}>
              <input
                style={styles.input}
                type={showProfilePassword ? 'text' : 'password'}
                value={profileForm.newPassword}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    newPassword: e.target.value,
                  })
                }
              />
              <button
                type="button"
                style={styles.eyeButton}
                onClick={() => setShowProfilePassword((v) => !v)}
              >
                {showProfilePassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {profileMessage && (
            <div style={styles.successText}>{profileMessage}</div>
          )}
          {error && <div style={styles.errorText}>{error}</div>}

          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 16,
              justifyContent: 'flex-end',
            }}
          >
            <button
              type="button"
              style={styles.btnSecondary}
              onClick={() => {
                fillProfileForm(currentUser);
                setProfileMessage('');
                setError('');
              }}
            >
              Annuler
            </button>
            <button type="submit" style={styles.btnPrimary} disabled={loading}>
              {loading ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  function renderAdmin() {
    const searchLower = search.toLowerCase();
    const filteredUsers = users.filter((u) => {
      const txt = `${u.prenom || ''} ${u.nom || ''} ${u.login || ''}`.toLowerCase();
      return txt.includes(searchLower);
    });

    return (
      <div style={styles.cardWide}>
        <div style={styles.headerRow}>
          <div>
            <div style={styles.title}>Tableau de bord Admin</div>
            <div style={styles.subtitle}>
              Connecté en tant que {currentUser?.prenom} {currentUser?.nom} (
              {currentUser?.role})
            </div>
          </div>
          <button style={styles.btnLogout} onClick={handleLogout}>
            Déconnexion
          </button>
        </div>

        <div style={styles.searchRow}>
          <input
            style={styles.searchInput}
            type="text"
            placeholder="Nom, prénom ou login…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button style={styles.btnSmallGhost} onClick={openAddModal}>
            + Ajouter un utilisateur
          </button>
        </div>

        {usersLoading && (
          <div style={{ fontSize: 13, marginTop: 8 }}>Chargement…</div>
        )}

        {adminMessage && (
          <div style={{ ...styles.successText, marginTop: 8 }}>
            {adminMessage}
          </div>
        )}
        {error && (
          <div style={{ ...styles.errorText, marginTop: 8 }}>{error}</div>
        )}

        <h2 style={{ fontSize: 18, marginTop: 16 }}>Liste des utilisateurs</h2>

        <div style={styles.usersList}>
          {filteredUsers.map((u) => (
            <div key={u.id} style={styles.userItem}>
              <div style={styles.userInfo}>
                <span style={{ fontWeight: 600 }}>
                  {u.prenom} {u.nom}
                </span>
                <span style={{ color: '#aaa' }}>{u.login}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    ...styles.badgeRole,
                    backgroundColor:
                      u.role === 'admin'
                        ? 'rgba(255,76,92,0.2)'
                        : 'rgba(255,255,255,0.05)',
                    color: u.role === 'admin' ? '#ff4c5c' : '#ddd',
                  }}
                >
                  {u.role.toUpperCase()}
                </div>
                <button
                  style={styles.btnSmallGhost}
                  onClick={() => openEditModal(u)}
                >
                  Modifier
                </button>
                <button
                  style={styles.btnSmallDanger}
                  onClick={() => handleDeleteUser(u)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}

          {!usersLoading && filteredUsers.length === 0 && (
            <div style={{ fontSize: 13, color: '#aaa', marginTop: 12 }}>
              Aucun utilisateur ne correspond à ta recherche.
            </div>
          )}
        </div>
      </div>
    );
  }

  function renderAddModal() {
    if (!showAddModal) return null;
    return (
      <div style={styles.modalOverlay}>
        <div style={styles.modalCard}>
          <div style={styles.modalHeaderRow}>
            <div style={styles.modalTitle}>Ajouter un utilisateur</div>
            <button
              style={styles.pillClose}
              type="button"
              onClick={() => setShowAddModal(false)}
            >
              Fermer
            </button>
          </div>

          <p style={{ fontSize: 13, color: '#bbb', marginBottom: 16 }}>
            Remplis les informations puis valide.
          </p>

          <form onSubmit={handleCreateUser}>
            <div>
              <div style={styles.fieldLabel}>Prénom</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={addForm.prenom}
                  onChange={(e) =>
                    setAddForm({ ...addForm, prenom: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Nom</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={addForm.nom}
                  onChange={(e) =>
                    setAddForm({ ...addForm, nom: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Login</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={addForm.login}
                  onChange={(e) =>
                    setAddForm({ ...addForm, login: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Rôle</div>
              <div style={styles.inputWrapper}>
                <select
                  style={{ ...styles.input, paddingRight: 40 }}
                  value={addForm.role}
                  onChange={(e) =>
                    setAddForm({ ...addForm, role: e.target.value })
                  }
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Mot de passe</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type={showAddPassword ? 'text' : 'password'}
                  value={addForm.password}
                  onChange={(e) =>
                    setAddForm({ ...addForm, password: e.target.value })
                  }
                  required
                />
                <button
                  type="button"
                  style={styles.eyeButton}
                  onClick={() => setShowAddPassword((v) => !v)}
                >
                  {showAddPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && <div style={styles.errorText}>{error}</div>}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 12,
                marginTop: 16,
              }}
            >
              <button
                type="button"
                style={styles.btnSecondary}
                onClick={() => setShowAddModal(false)}
              >
                Annuler
              </button>
              <button
                type="submit"
                style={styles.btnPrimary}
                disabled={loading}
              >
                {loading ? 'Création…' : "Créer l'utilisateur"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  function renderEditModal() {
    if (!showEditModal) return null;
    return (
      <div style={styles.modalOverlay}>
        <div style={styles.modalCard}>
          <div style={styles.modalHeaderRow}>
            <div>
              <div style={styles.modalTitle}>Modifier un utilisateur</div>
              {editUserId && (
                <div
                  style={{ fontSize: 12, color: '#aaa', marginTop: 4 }}
                >{`ID #${editUserId}`}</div>
              )}
            </div>
          </div>

          <form onSubmit={handleEditUser}>
            <div>
              <div style={styles.fieldLabel}>Prénom</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={editForm.prenom}
                  onChange={(e) =>
                    setEditForm({ ...editForm, prenom: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Nom</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={editForm.nom}
                  onChange={(e) =>
                    setEditForm({ ...editForm, nom: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Login</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type="text"
                  value={editForm.login}
                  onChange={(e) =>
                    setEditForm({ ...editForm, login: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Rôle</div>
              <div style={styles.inputWrapper}>
                <select
                  style={{ ...styles.input, paddingRight: 40 }}
                  value={editForm.role}
                  onChange={(e) =>
                    setEditForm({ ...editForm, role: e.target.value })
                  }
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </div>
            </div>

            <div>
              <div style={styles.fieldLabel}>Nouveau mot de passe (optionnel)</div>
              <div style={styles.inputWrapper}>
                <input
                  style={styles.input}
                  type={showEditPassword ? 'text' : 'password'}
                  value={editForm.newPassword}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      newPassword: e.target.value,
                    })
                  }
                />
                <button
                  type="button"
                  style={styles.eyeButton}
                  onClick={() => setShowEditPassword((v) => !v)}
                >
                  {showEditPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && <div style={styles.errorText}>{error}</div>}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 12,
                marginTop: 16,
              }}
            >
              <button
                type="button"
                style={styles.btnSecondary}
                onClick={() => setShowEditModal(false)}
              >
                Annuler
              </button>
              <button
                type="submit"
                style={styles.btnPrimary}
                disabled={loading}
              >
                {loading ? 'Enregistrement…' : 'Enregistrer les modifications'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Root render
  let content;
  if (!currentUser || view === 'login') {
    content = renderLoginRegisterCard();
  } else if (currentUser.role === 'admin' && view === 'admin') {
    content = renderAdmin();
  } else {
    content = renderProfile();
  }

  return (
    <div style={styles.page}>
      <div style={styles.inner}>{content}</div>
      {renderAddModal()}
      {renderEditModal()}
    </div>
  );
}

export default App;
