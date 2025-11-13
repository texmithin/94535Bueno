// src/controllers/users.controller.js
import UserModel from "../dao/models/User.model.js";

export const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.json({
      status: "success",
      payload: users
    });
  } catch (error) {
    console.error("Error al obtener users:", error);
    res.status(500).json({
      status: "error",
      message: "Error al obtener usuarios",
      error: error.message
    });
  }
};


