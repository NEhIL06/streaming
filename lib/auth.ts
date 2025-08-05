import {NextAuthOptions} from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { connectToDb } from './ds';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export const authOptions:NextAuthOptions = {
    //providers mei aisa hota hai ki 
    providers:[
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Username", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" }
              },
            
              async authorize(credentials) {
                
                if(!credentials?.password || !credentials.email){
                    throw new Error("No Email or Password present here");
                }
                
                try {
                    await connectToDb(); // connect to db -> check if the user with the passed credentials exists or not -> if valid check if the passwords match witht the db or not ->return the 
                    const user = await User.findOne({
                        email:credentials.email,
                    });
                    if(!user){
                        throw new Error("User not found");
                    }

                    const valid = await bcrypt.compare(credentials.password,user.password);
                    if(!valid){
                        throw new Error("Password not Match");
                    }

                    return {
                        id:user._id.toString(),
                        email:user.email
                    };

                } catch (error) {
                    throw error;
                }
                }
        })
        
    ], //
    callbacks:{
        async jwt({token,user}){
            if(user){token.id = user.id;}
            return token;
        },
        async session({session,token}){  // token milega jwt se
            if(session.user){
                session.user.id = token.id as string
            }
            return session;
        }
    },
    pages:{
        signIn:"/login",
        error:"/login"
    }, 
    session:{
        strategy:'jwt',
        maxAge:30*24*60*60
    },
    secret: process.env.AUTH_SECRET
}
