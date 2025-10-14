const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserAuthSchema = new Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ['user', 'admin'], // Puedes ajustar los roles según tu app
        default: 'user'
    }
});

const UserAuth = mongoose.model('UserAuth', UserAuthSchema);

module.exports = UserAuth;
