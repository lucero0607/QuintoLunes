const User=require('../models/userModel')

class UserService{
    constructor(){}

    async getAll(){
        const user= await User.find({})
    }
    async filterById(id){
        const user=await User.findOne({_id_id})
    }
    async create(data){
        const user=new User(data)
        return await user.save()
    }
    async update(data){
        return await user.findByIdAndUpdate({_id:id},data)
    }
    async delete(id){
        return await user.deleteOne({_id:id})
    }
}

module.exports=UserService