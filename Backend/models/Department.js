import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  DepartName: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
});

export default mongoose.model('Department', departmentSchema);
