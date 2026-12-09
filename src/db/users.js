import mongoose from "mongoose";
const UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    passwordHash:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['student','admin'],
        default:'student'
    },
})

export const User=mongoose.model('User',UserSchema);