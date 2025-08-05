
import mongoose from "mongoose";
 

const MONGODB_URL = process.env.MONGODB_URL!;

if(!MONGODB_URL){
    throw new Error("No value found for MongoDb_URL in env");
}
let cached = global.mongoose;
if(!cached){
    cached = global.mongoose = {conn:null , promise:null};
}   

export async function connectToDb() {
    if(cached.conn) return cached.conn;
    if(!cached.promise){
        const opts ={
            bufferCommands:true, // queues up all the CRUD opereation untill and connection is established with the DB
            maxPollSize:10 // How many max connections can be made with the mongodb is defined here
        }
        cached.promise = mongoose
        .connect(MONGODB_URL,opts)
        .then(()=> mongoose.connection);
    }
    
    try {
        cached.conn = await cached.promise;
    } catch (error ) {
        cached.promise = null;
        throw error;
    }

    return cached.conn;
 
}
