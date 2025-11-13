// src/routes/mocks.router.js
import { Router } from "express";
import { faker } from "@faker-js/faker";

import { generateMockUsers } from "../mocks/mockingUsers.js";
import UserModel from "../dao/models/User.model.js";
import PetModel from "../dao/models/Pet.model.js";

const router = Router();

/* ---------------------- Helper para mockear Pets ---------------------- */
function generateMockPets(amount = 1) {
  const pets = [];

  for (let i = 0; i < amount; i++) {
    const specie = faker.helpers.arrayElement(["dog", "cat", "rabbit", "hamster"]);

    pets.push({
      name: faker.word.noun(),
      specie,
      birthDate: faker.date.past(),
      adopted: false,
      owner: null
    });
  }

  return pets;
}

/* -------------------------- /mockingpets -------------------------- */
/**
 * GET /api/mocks/mockingpets?count=100
 * Genera N mascotas ficticias (por defecto 100 si no mandas count).
 * Este endpoint es el que se migró desde el primer desafío.
 */
router.get("/mockingpets", (req, res) => {
  const count = Number(req.query.count) || 100;

  const pets = generateMockPets(count);

  return res.json({
    status: "success",
    payload: pets
  });
});


router.get("/mockingusers", (req, res) => {
  const count = Number(req.query.count) || 50;

  const users = generateMockUsers(count);

  return res.json({
    status: "success",
    payload: users
  });
});


router.post("/generateData", async (req, res) => {
  try {
    let { users = 0, pets = 0 } = req.body;

    users = Number(users) || 0;
    pets = Number(pets) || 0;

    if (users < 0 || pets < 0) {
      return res.status(400).json({
        status: "error",
        message:
          'Los parámetros "users" y "pets" deben ser números positivos o cero.'
      });
    }

    // Generar datos mock
    const mockUsers = users > 0 ? generateMockUsers(users) : [];
    const mockPets = pets > 0 ? generateMockPets(pets) : [];

    // Insertar en Mongo
    let insertedUsers = [];
    let insertedPets = [];

    if (mockUsers.length > 0) {
      insertedUsers = await UserModel.insertMany(mockUsers);
    }

    if (mockPets.length > 0) {
      insertedPets = await PetModel.insertMany(mockPets);
    }

    return res.json({
      status: "success",
      message: "Datos generados e insertados correctamente.",
      payload: {
        usersRequested: users,
        petsRequested: pets,
        usersInserted: insertedUsers.length,
        petsInserted: insertedPets.length
      }
    });
  } catch (error) {
    console.error("Error en /api/mocks/generateData:", error);

    return res.status(500).json({
      status: "error",
      message: "Error al generar e insertar datos mock.",
      error: error.message
    });
  }
});

export default router;
