import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required."],
    match: /^[a-zA-Z0-9_]+$/,
    message: "Username cannot be empty"
  },
  role:{
    type: String,
    required: [true, "Role is required."],
    enum: {
      values: ['user', 'admin'],
    },
    default: 'user'
  },
  email: {
    type: String,
    required: [true, "Email is required."],
    unique: true,
    match: /.+\@.+\..+/,
  },
  password: {
    type: String,
    required: function(){
      return !this.googleId;
    },
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true, //only include document contain field
  }
});

const User = mongoose.model("User", userSchema);

export default User;
