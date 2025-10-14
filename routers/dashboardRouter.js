const express=require('express')
const { verifyToken } = require('../middlewares/verifytoken')
const router= express.Router()
const {verifyToken}=require(' ../middlewares/verifyToken')

router.get('/',verifyToken,(req,res)=>{
    res.status(200).send('Deashboard.Usuario:'+req.user.email)
})

module.exports=router