import mongoose,{Schema} from 'mongoose';

const verifiedFreelancerSchema = new Schema({
    clientId : {
        type: Schema.Types.ObjectId,
        ref: 'User',},
        title : {type: String, required: true},
        description : {type: String, required: true},
        skills : {type: [String], required: true},
        category : {type: String, required: true},
        deadline : {type: Date, required: true},
        status : {type: String, enum: ['open', 'in progress', 'completed','rejected'], default: 'open'},
        assignedFreelancer : {
            name : {type: String},
            phoneNumber : {type: String},
            email : {type: String},
        },
        jobType : {type: String, enum: ['one-time', 'contract','ongoing'], required: true},
        budget : {type: Number, required: true},
        budgetType : {type: String, enum: ['fixed', 'hourly'], required: true},

},{timestamps:true})

const VerifiedFreelancer = mongoose.models.VerifiedFreelancer || mongoose.model('VerifiedFreelancer',verifiedFreelancerSchema)
export default VerifiedFreelancer