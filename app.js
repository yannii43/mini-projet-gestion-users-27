// app.js

// 1. Imports
const express = require('express');
const path = require('path');
const session = require('express-session');
const bodyParser = require('body-parser');
const cors = require('cors');           // pour React
const db = require('./db');             // connexion MySQL

// 2. On crée l'application Express
const app = express();

// 2bis. CORS pour le frontend React (port 5173)
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: false
}));

// 3. Middlewares globaux

// Pour lire les données des formulaires (POST x-www-form-urlencoded)
app.use(bodyParser.urlencoded({ extended: false }));

// Pour lire le JSON envoyé par fetch()
app.use(bodyParser.json());

// Pour servir les fichiers statiques (HTML, CSS, JS) du dossier "public"
app.use(express.static(path.join(__dirname, 'public')));

// Pour gérer les sessions (authentification classique)
app.use(session({
  secret: 'mini-projet-secret',
  resave: false,
  saveUninitialized: false
}));

// 4. Route racine (optionnelle)
app.get('/', (req, res) => {
  res.send('Hello Yann, ton serveur Express fonctionne !');
});

// 5. Route de test de la base
app.get('/test-db', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM utilisateur');
    res.json(rows);
  } catch (error) {
    console.error('Erreur de connexion à la base :', error);
    res.status(500).send('Erreur de connexion à la base de données');
  }
});

// 6. AUTHENTIFICATION (version HTML + session)

// 6.1. Afficher la page de login HTML
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// 6.2. Traitement du formulaire de login HTML
app.post('/login', async (req, res) => {
  const { login, password } = req.body;

  // Petit log pour debug
  console.log('[/login] Form HTML reçu =>', { login, password });

  try {
    const [rows] = await db.query(
      'SELECT * FROM utilisateur WHERE login = ? AND password = ?',
      [login, password]
    );

    if (rows.length === 0) {
      console.log('[/login] Aucun utilisateur trouvé');
      return res.redirect('/login?error=1');
    }

    const user = rows[0];

    // On stocke l'utilisateur en session
    req.session.user = {
      id: user.id,
      prenom: user.prenom,
      nom: user.nom,
      login: user.login,
      role: user.role
    };

    // Redirection selon le rôle
    if (user.role === 'admin') {
      return res.redirect('/users');
    } else {
      return res.redirect('/profile');
    }
  } catch (err) {
    console.error('[/login] Erreur', err);
    res.status(500).send('Erreur serveur');
  }
});

// 6.3. Déconnexion HTML
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

// 7. Middleware pour protéger les routes HTML
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

// 8. Page admin : gestion des utilisateurs (HTML)
app.get('/users', requireAuth, (req, res) => {
  // Optionnel : vérifier le rôle admin
  if (req.session.user.role !== 'admin') {
    return res.redirect('/profile');
  }
  res.sendFile(path.join(__dirname, 'public', 'users.html'));
});

// 9. Page profil utilisateur simple (HTML)
app.get('/profile', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'profile.html'));
});

// 10. API HTML : récupérer la liste des utilisateurs (avec recherche) – protégée
app.get('/api/users', requireAuth, async (req, res) => {
  const search = req.query.search || '';

  try {
    let sql = 'SELECT * FROM utilisateur';
    let params = [];

    if (search) {
      sql += ' WHERE prenom LIKE ? OR nom LIKE ? OR login LIKE ?';
      const like = `%${search}%`;
      params = [like, like, like];
    }

    // ✅ Admin d’abord, puis tri alphabétique
    sql += ' ORDER BY (role = "admin") DESC, prenom ASC, nom ASC, id ASC';

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('[/api/users] Erreur', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 11. API HTML : ajouter un utilisateur
app.post('/api/users', requireAuth, async (req, res) => {
  const { prenom, nom, login, password, role } = req.body;

  if (!prenom || !nom || !login || !password || !role) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }

  try {
    await db.query(
      'INSERT INTO utilisateur (prenom, nom, login, password, role) VALUES (?, ?, ?, ?, ?)',
      [prenom, nom, login, password, role]
    );

    res.status(201).json({ message: 'Utilisateur créé' });
  } catch (err) {
    console.error('[/api/users POST] Erreur', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Ce login existe déjà' });
    }
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 12. API HTML : supprimer un utilisateur
app.delete('/api/users/:id', requireAuth, async (req, res) => {
  const { id } = req.params;

  try {
    // On récupère l’utilisateur avant de le supprimer
    const [rows] = await db.query(
      'SELECT login, role FROM utilisateur WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }

    const user = rows[0];

    // Protection : admin principal
    if (user.login === 'admin' && user.role === 'admin') {
      return res
        .status(400)
        .json({ error: "Impossible de supprimer l'administrateur principal" });
    }

    await db.query('DELETE FROM utilisateur WHERE id = ?', [id]);
    return res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    console.error('Erreur DELETE /api/users/:id :', err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 13. API HTML : modifier un utilisateur
app.put('/api/users/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const { prenom, nom, login, password, role } = req.body;

  if (!prenom || !nom || !login || !password || !role) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }

  try {
    await db.query(
      'UPDATE utilisateur SET prenom = ?, nom = ?, login = ?, password = ?, role = ? WHERE id = ?',
      [prenom, nom, login, password, role, id]
    );

    res.json({ message: 'Utilisateur mis à jour' });
  } catch (err) {
    console.error('[/api/users PUT] Erreur', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Ce login existe déjà' });
    }
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 14. API pour le frontend React (version JSON, sans session)

// 14.1 Login JSON pour React
app.post('/api/mobile/login', async (req, res) => {
  const { login, password } = req.body;

  if (!login || !password) {
    return res.status(400).json({
      success: false,
      error: 'Login et mot de passe obligatoires',
    });
  }

  try {
    const [rows] = await db.query(
      'SELECT id, prenom, nom, login, role FROM utilisateur WHERE login = ? AND password = ?',
      [login, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        error: 'Identifiants incorrects',
      });
    }

    const user = rows[0];

    return res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.error('Erreur /api/mobile/login :', err);
    return res.status(500).json({
      success: false,
      error: 'Erreur serveur',
    });
  }
});

// 14.1 bis – Inscription JSON pour React
app.post('/api/mobile/register', async (req, res) => {
  const { prenom, nom, login, password } = req.body;

  if (!prenom || !nom || !login || !password) {
    return res.status(400).json({
      success: false,
      error: 'Tous les champs sont obligatoires',
    });
  }

  try {
    // création avec rôle user par défaut
    await db.query(
      'INSERT INTO utilisateur (prenom, nom, login, password, role) VALUES (?, ?, ?, ?, ?)',
      [prenom, nom, login, password, 'user']
    );

    const [rows] = await db.query(
      'SELECT id, prenom, nom, login, role FROM utilisateur WHERE login = ?',
      [login]
    );

    const user = rows[0];

    return res.status(201).json({
      success: true,
      user,
    });
  } catch (err) {
    console.error('Erreur /api/mobile/register :', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        error: 'Ce login existe déjà',
      });
    }
    return res.status(500).json({
      success: false,
      error: 'Erreur serveur',
    });
  }
});

// 14.2 Liste des utilisateurs pour React (administrateur)
app.get('/api/mobile/users', async (req, res) => {
  try {
    const [rows] = await db.query(
      // ✅ Admins en haut puis tri par prénom/nom
      'SELECT id, prenom, nom, login, role FROM utilisateur ' +
      'ORDER BY (role = "admin") DESC, prenom ASC, nom ASC, id ASC'
    );
    return res.json(rows);
  } catch (err) {
    console.error('Erreur /api/mobile/users (GET) :', err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 14.3 Création d’un utilisateur par l’admin (React)
app.post('/api/mobile/users', async (req, res) => {
  const { prenom, nom, login, password, role } = req.body;

  if (!prenom || !nom || !login || !password || !role) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }

  try {
    await db.query(
      'INSERT INTO utilisateur (prenom, nom, login, password, role) VALUES (?, ?, ?, ?, ?)',
      [prenom, nom, login, password, role]
    );

    const [rows] = await db.query(
      'SELECT id, prenom, nom, login, role FROM utilisateur WHERE login = ?',
      [login]
    );

    const user = rows[0];

    return res.status(201).json({ user });
  } catch (err) {
    console.error('Erreur /api/mobile/users (POST) :', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Ce login existe déjà' });
    }
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 14.4 Mise à jour d’un utilisateur (profil OU admin)
app.put('/api/mobile/users/:id', async (req, res) => {
  const { id } = req.params;
  const { prenom, nom, login, password, role } = req.body;

  if (!prenom || !nom || !login) {
    return res
      .status(400)
      .json({ error: 'Prénom, nom et login sont obligatoires' });
  }

  try {
    // construction dynamique de la requête
    let sql =
      'UPDATE utilisateur SET prenom = ?, nom = ?, login = ?';
    const params = [prenom, nom, login];

    if (role) {
      sql += ', role = ?';
      params.push(role);
    }

    if (password && password.trim() !== '') {
      sql += ', password = ?';
      params.push(password);
    }

    sql += ' WHERE id = ?';
    params.push(id);

    await db.query(sql, params);

    const [rows] = await db.query(
      'SELECT id, prenom, nom, login, role FROM utilisateur WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }

    const user = rows[0];
    return res.json({ user });
  } catch (err) {
    console.error('Erreur /api/mobile/users/:id (PUT) :', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Ce login existe déjà' });
    }
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 14.5 Suppression d’un utilisateur (admin, côté React)
app.delete('/api/mobile/users/:id', async (req, res) => {
  const { id } = req.params;

  try {
    // On récupère l’utilisateur avant de le supprimer
    const [rows] = await db.query(
      'SELECT login, role FROM utilisateur WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }

    const user = rows[0];

    // Protection : admin principal
    if (user.login === 'admin' && user.role === 'admin') {
      return res
        .status(400)
        .json({ error: "Impossible de supprimer l'administrateur principal" });
    }

    await db.query('DELETE FROM utilisateur WHERE id = ?', [id]);
    return res.json({ success: true });
  } catch (err) {
    console.error('Erreur /api/mobile/users/:id (DELETE) :', err);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 15. Lancer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
