const mongoose = require("mongoose");

//Schema creation for chat
const chatSchema = new mongoose.Schema({
  id: {
    type: Number,
  },
  to: {
    type: String,
    required:true,
  },
  from: {
    type: String,
    required:true,
  },
  message: {
    type: String,
    maxLength:50,
  },
  created_at: {
    type: Date,
    required:true,
  },
}); 


//model creation
const Chat = mongoose.model("Chat",chatSchema);

module.exports = Chat; 