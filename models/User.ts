import mongoose,{Date, model, Schema ,models} from "mongoose";
import bycryt from "bcryptjs";

export interface IUser {
    email: string;
    password: string;
    _id?: mongoose.Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}

const userSchema = new Schema<IUser> (
    {
        email:{type: String,unique:true,required:true},
        password:{type: String,required:true}
    },
    {
        timestamps:true
    }
);

userSchema.pre("save",async function(next){
    if(this.isModified("password")){
        this.password = await bycryt.hash(this.password,10);
    }
    next();
});

const User = models?.User || model("user",userSchema);

export default User;