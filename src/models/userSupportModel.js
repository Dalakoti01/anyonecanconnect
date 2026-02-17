import mongoose,{Schema} from "mongoose";

const userSupportSchema =  new Schema({
    userId : {type : Schema.Types.ObjectId,ref : "User"},
    paymentId : {type : Schema.Types.ObjectId,ref : "Payment"},
    jobId : {type : Schema.Types.ObjectId,ref : "Job"},
    applicationId : {type : Schema.Types.ObjectId,ref : "Application"},
    role : {type : String,required : true},
    subject : {type : String,required : true},
    message : {type : String,required : true},
    priority : {type : String , enum : ['High','Low'],default : 'low'},
    status : {type : String ,enum : ['Pending','Resolved'],default : 'Pending'},
    isRead : {type : Boolean , default : false}
},{timestamps : true});

const userSupportModel = mongoose.models.userSupport || mongoose.model("userSupport",userSupportSchema);

export default userSupportModel;