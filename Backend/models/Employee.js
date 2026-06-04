import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  EmpID: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  EmpFirstName: {
    type: String,
    required: true,
    trim: true,
  },
  EmpLastName: {
    type: String,
    required: true,
    trim: true,
  },
  EmpGender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true,
  },
  EmpDateOfBirth: {
    type: Date,
    required: true,
  },
  EmpEmail: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  EmpTelephone: {
    type: String,
    trim: true,
  },
  EmpAddress: {
    type: String,
    trim: true,
  },
  EmpHireDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  EmpStatus: {
    type: String,
    enum: ['Active', 'Inactive', 'Terminated'],
    default: 'Active',
  },
  DepartName: {
    type: String,
    required: true,
    trim: true,
  },
  PosName: {
    type: String,
    required: true,
    trim: true,
  },
});

export default mongoose.model('Employee', employeeSchema);
