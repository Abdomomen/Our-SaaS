import mongoose, {Schema} from "mongoose";

const CourseSchema= new Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        required:true,
        trim:true
    },
    price:{
        type:Number,
        required:true
    },
    sections:[
        {
            type:Schema.Types.ObjectId,
            ref:"Section"
        }
    ],
    teacher:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    coverImage:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["draft","published","archived"],
        default:"draft"
    }
})

const Course = mongoose.model("Course", CourseSchema);

export default Course;

