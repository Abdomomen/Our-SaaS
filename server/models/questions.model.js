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
        select:false
    },
    explanation:{
        type:String,
        select:false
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

const Question = mongoose.model("Question", QuestionSchema);

export default Question;
