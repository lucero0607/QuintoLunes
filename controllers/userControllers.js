exports.getAllUsers=(req,res)=>{
    console.group(`accediendo a todos los usuarios`)
}

exports.getUser=(req,res)=>{
    console.log(req.params.id)
    console.group(`Accediendo a usuario CON ID: `+req.params.id)
}

exports.createUser=(req,res)=>{
    let data=req.body
    const{nombre,apellido,email,telefono}=data
    console.log(nombre,apellido,email,telefono)
    res.send(`usuario creado correctamente`)
}

exports.updateUser=(req,res)=>{
    let data=req.body
    const{nombre,apellido,email,telefono}=data
    console.log(nombre,apellido,email,telefono)

    console.log(req.params.id)
    console.log(nombre,apellido,email,telefono)
    res.send(`usuario modificado correctamente`)
}
exports.deleteUser=(req,res)=>{
    console.group(req.params.id)
    res.send(`usuario eliminado `)

}