const UserAuth = require('../models/authModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config(); // Cargar variables de entorno

class AuthService {
    constructor() {}

    async register(data) {
        data.password = bcrypt.hashSync(data.password, 10);
        const userAuth = new UserAuth(data);
        return await userAuth.save();
    }

    async filterByEmail(email) {
        const userAuth = await UserAuth.findOne({ email });
        return userAuth;
    }

    generateToken(user) {
    // Convertimos el documento Mongoose en un objeto plano
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role
    };

    // Firmamos el token
    return jwt.sign(payload, process.env.JWT_SECRET || 'secretKey', {
      expiresIn: '10s' // coincide con la cookie de 10 segundos
    });
  }
}

module.exports = AuthService;

