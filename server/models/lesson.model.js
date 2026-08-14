import mongoose , {Schema} from "mongoose"

const LessonSchema= new Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    type:{
        type:String,
        enum:["youtube","bunny","vdocipher"]
    },
    duration:{
        type:Number,
        
    },
    videoUrl:{
        type:String,
        required:true,
        select:false
    },
    
})

const Lesson = mongoose.model("Lesson", LessonSchema);

export default Lesson;