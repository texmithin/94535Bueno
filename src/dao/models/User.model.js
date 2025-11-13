// src/dao/models/User.model.js
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    first_name: String,
    last_name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, default: "user" },
    pets: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "Pets",
      default: []
    }
  },
  { timestamps: true }
);

const UserModel = mongoose.model("Users", UserSchema);

export default UserModel;

