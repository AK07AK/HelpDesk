import mongoose from "mongoose";


const ticketSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ["open", "in_progress", "resolved", "closed"],
    default: "open"
  },


  createdBy: {
    type: String,
    ref: "User",   // Link to user schema
    required: true
  },

  assignedTo: {
    type: String,
    ref: "User"    // Who is handling the ticket
  },

  dueDate: {
    type: Date
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Ticket", ticketSchema);
