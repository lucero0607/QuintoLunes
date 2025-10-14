const UserService = require('../services/userService');
const userService = new UserService();

// Obtener todos los usuarios
exports.getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAll();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener un usuario por ID
exports.getUser = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await userService.getById(id);

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear nuevo usuario
exports.createUser = async (req, res) => {
  try {
    const data = req.body;
    const newUser = await userService.create(data);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar usuario existente
exports.updateUser = async (req, res) => {
  let data=req.body
  const id=req.params.id
  const users=await userServide.filterById(id)
  if(!user){
    return res.status(400).json({'message':"usuario no encontrado"})  
  }

  await userService.update(id,data)
  res.send('usuario modificado correctamente')
}
// Eliminar usuario
exports.deleteUser = async (req, res) => {
    const id=req.params.id
    if(!user){
        return res.status(400).json({'message':"usuario no encontrado"})
    }
    await userService.delete(id)
    res.send('Se elimino el usuario correctamente')
}