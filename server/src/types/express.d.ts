import { UserRole } from "../models/User.ts";


declare global {
    namespace Express{
        interface Request{
            authUser:{
                userId:string,
                role:UserRole
            }
        }
    }
}