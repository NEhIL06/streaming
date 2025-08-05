import mongoose,{Date, model, Schema ,models} from "mongoose";

export const video_dimension = {
    width:1080,
    height:1920,
} as const

export interface IVideo {
    _id?: mongoose.Types.ObjectId;
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
    controls?: boolean;
    transformation?:{
        height:number;
        width:number;
        quality?: number
    },
    createdAt?: Date,
    updatedAt?: Date,
}

const video_schema = new Schema<IVideo> ({
    title:{type:String,required:true,unique:true},
    description:{type:String,required:true},
    videoUrl:{type:String,required:true},
    thumbnailUrl:{type:String,required:true},
    controls:{type:Boolean,default:true},
    transformation:{
        height:{type:Number,default:video_dimension.height},
        width:{type:Number,default:video_dimension.width},
        quality:{type:Number,min:1,max:100}
    }
},{timestamps:true});

const Video = models?.Video || model<IVideo>("video",video_schema);

export default Video;

