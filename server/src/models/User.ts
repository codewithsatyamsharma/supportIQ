import mongoose,{Schema,Document} from "mongoose";
import { string } from "zod";

export type UserRole = 'customer' | "support_admin"

export interface IUser extends Document {
    name:string,
    email:string,
    passwordHash:string,
    role:UserRole,
    createdAt:Date,
    UpdatedAt:Date
}


const userSchema = new Schema<IUser>({
     name:{
        type:String,
        required:true,
        trim:true,
        minLength:2,
        maxLength:50
     },
     email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true

     },
     passwordHash:{
        type:String,
        required:true,
        select:false

     },
     role:{
        type:String,
        enum:["customer","support_admin"],
        default:"customer"
     }
},{
    timestamps:true
})

const User = mongoose.model<IUser>("User", userSchema);

export default User;

