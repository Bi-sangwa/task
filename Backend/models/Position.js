import mongoose from 'mongoose';

const positionSchema = new mongoose.Schema({
  PosName: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  RequiredQualification: {
    type: String,
    trim: true,
  },
});

export default mongoose.model('Position', positionSchema);
