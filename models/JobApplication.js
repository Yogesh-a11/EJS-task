import mongoose, { model, Schema } from 'mongoose';

const jobSchema = new Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
},

  fullName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email',
    ], 
  },

  phone: {
    type: String,
    required: true
  },

  resumeLink: {
    type: String,
    required: true
  },

  experience: String,

  appliedAt: { 
    type: Date, 
    default: Date.now 
},

}, { timestamps: true });

const JobApplication = model('JobApplication', jobSchema);

export default JobApplication;
