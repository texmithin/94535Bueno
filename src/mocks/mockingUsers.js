// src/mocks/mockingUsers.js
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";

const PASSWORD = "coder123";
const SALT_ROUNDS = 10;

// Hasheamos UNA sola vez la contraseña y la reutilizamos
const hashedPassword = bcrypt.hashSync(PASSWORD, SALT_ROUNDS);

/**
 * Genera un arreglo de usuarios mockeados con formato similar a Mongo.
 * @param {number} amount - Cantidad de usuarios a generar
 * @returns {Array<Object>}
 */
export function generateMockUsers(amount = 1) {
  const users = [];

  for (let i = 0; i < amount; i++) {
    const id = new mongoose.Types.ObjectId();
    const createdAt = new Date();

    users.push({
      _id: id,
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email().toLowerCase(),
      password: hashedPassword,
      role: faker.helpers.arrayElement(["user", "admin"]),
      pets: [],
      createdAt,
      updatedAt: createdAt,
      __v: 0
    });
  }

  return users;
}
