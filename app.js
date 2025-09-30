const express = require('express')
const app = express()

const userRouters = require('./routers/userRouters')

app.get('/', (req, res) => {
    console.log('Servidor creado por express.js')
    res.send('Servidor funcionando')
});
app.use(express.json())
app.use('/users', userRouters)

app.listen(3000, () => {
    console.log('Aplicación con Express escuchando en el puerto 3000')
});