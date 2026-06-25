
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
   name: { type: String, required: true, unique: true },
   email:{type:String,required:true, unique:true}

});



export const RegisterGet = new mongoose.model("Means", userSchema)
