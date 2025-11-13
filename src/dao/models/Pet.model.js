// src/dao/models/Pet.model.js
import mongoose from "mongoose";

const PetSchema = new mongoose.Schema(
  {
    name: String,
    specie: String,
    birthDate: Date,
    adopted: { type: Boolean, default: false },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      default: null
    }
  },
  { timestamps: true }
);

const PetModel = mongoose.model("Pets", PetSchema);

export default PetModel;

