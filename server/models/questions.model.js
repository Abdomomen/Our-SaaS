import mongoose,{Schema} from "mongoose";

const QuestionSchema = new Schema({
    questionText:{
        type:String,
        required:true,
        trim:true
    },
    questionType:{
        type:String,
        enum:["multipleChoice","trueFalse","fillInTheBlank"],
        required:true
    },
    options:{
        type:[String],
    },
    correctOption:{
        type:String,
    },
    explanation:{
        type:String,
    },
    marks:{
        type:Number,
        required:true
    },
    negativeMarks:{
        type:Number,
        required:true
    },
})

