import { NextRequest,NextResponse } from "next/server";
import { connectToDb } from "@/lib/ds";
import User from "@/models/User";



export async function POST(request:NextRequest){
    try{
        const {email,password} = await request.json();
        if(!email && !password){
            return NextResponse.json(
                {error: "Email and Password Required"},
                {status:400} 
            );     
        }
        await connectToDb();//Connecting to the Database
        const existing_user = await User.findOne(email);
        if(existing_user){                              // Checking if the user exists in the database
            return NextResponse.json(
                {error: "User Already Exist"},
                {status:400} 
            ); 
        }

        await User.create(                             //creating the user
            {                                       
                email,          
                password
            }
        );
        return NextResponse.json(
            {message: "User Registered Succesfully"},
            {status:201}// returning the resoponce
        )

    }catch(error){
        return NextResponse.json(
            {error: error},
            {status:500} 
        );
    }
}