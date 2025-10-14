const AuthService = require('../services/authService');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); // 👈 Necesario para firmar el token
const authService = new AuthService();

// --- REGISTRO ---
exports.register = async (req, res) => {
  try {
    const { name, email, password, rol } = req.body;

    // Aquí iría la lógica para guardar el usuario en la base de datos
    await authService.register({ name, email, password, rol });

    // Redirige al login con un query param de éxito
    res.redirect('/login?success=1');
  } catch (error) {
    console.error(error);
    res.render('register', { error: 'Ocurrió un error al registrar el usuario' });
  }
};


// --- LOGIN ---
exports.login = async (req, res) => {
  try {
    const { email, password,role } = req.body;

    // Buscar usuario por correo
    const userAuth = await authService.filterByEmail(email);
    if (!userAuth) {
      return res.status(400).json({ message: "Usuario Administrador no encontrado" });
    }

    // Validar contraseña
    const passwordMatch = bcrypt.compareSync(password, userAuth.password);
    if (!passwordMatch) {
      return res.status(400).json({ message: "Contraseña incorrecta" });
    }

    // 🟢 Generar token JWT con expiración de 20 segundos
    const token = jwt.sign(
      { id: userAuth.id, email: userAuth.email },  // payload del token
      process.env.JWT_SECRET || 'secretKey',       // clave secreta
      { expiresIn: '20s' }                         // ⏳ dura 20 segundos
    );

    // 🔒 Guardar token en cookie segura por 20 segundos
    res.cookie('token', token, {
      httpOnly: true,  // protege contra XSS
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 20 * 1000 // 20 segundos
    });

    // Redirigir al dashboard protegido
    return res.redirect('/dashboard');

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// --- LOGOUT ---
exports.logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  });

  // Redirigir al login después del logout
  return res.redirect('/login');
};
