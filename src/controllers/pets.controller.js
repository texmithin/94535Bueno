// src/controllers/pets.controller.js
import PetModel from "../dao/models/Pet.model.js";

export const getPets = async (req, res) => {
  try {
    const pets = await PetModel.find();
    res.json({
      status: "success",
      payload: pets
    });
  } catch (error) {
    console.error("Error al obtener pets:", error);
    res.status(500).json({
      status: "error",
      message: "Error al obtener mascotas",
      error: error.message
    });
  }
};

