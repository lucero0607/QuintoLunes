const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  nombre: { type: String, required: true },
  apellido: { type: String },
  email: { type: String, required: true, unique: true },
  telefono: { type: String }
});

const User = mongoose.model('User', userSchema);

module.exports = User;
