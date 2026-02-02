import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, "Full name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    lowercase: true,
    unique: true, // One email can only apply once
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
  },
  university: {
    type: String,
    required: [true, "University is required"],
  },
  degree: {
    type: String,
    required: [true, "Degree is required"],
  },
  cvUrl: {
    type: String,
    required: [true, "CV URL is required"],
  },
  cvPublicId: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "reviewed", "shortlisted", "rejected"],
    default: "pending",
  },
  notes: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create index for unique email
ApplicationSchema.index({ email: 1 }, { unique: true });

export default mongoose.models.Application ||
  mongoose.model("Application", ApplicationSchema);
