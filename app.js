const express = require('express');
const app = express();
const path = require('path');
const morgan = require('morgan');
const userRouter = require('./routers/userRouters');
const authRouter = require('./routers/authRouter');
const userLogin = require('./middlewares/userLogin');
const connection = require('./database/connection');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken'); // 👈 Necesario para verificar el token

// --- Middlewares globales ---
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan('dev'));
app.use(userLogin);

// --- Configuración de vistas ---
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// --- Archivos estáticos ---
app.use(express.static(path.join(__dirname, 'public')));

// --- Rutas de vistas ---
app.get('/', (req, res) => res.render('index'));
app.get('/login', (req, res) => res.render('login'));
app.get('/register', (req, res) => res.render('register'));

app.get('/dashboard', (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect('/login?expired=true');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretKey');
    res.render('dashboard', { user: decoded });
  } catch (error) {
    return res.redirect('/login?expired=true');
  }
});



// --- Rutas del backend ---
app.use('/users', userRouter);
app.use('/auth', authRouter);

// --- Iniciar servidor ---
app.listen(3000, () => {
  console.log("✅ Servidor corriendo en http://localhost:3000");
});
