// src/config/mongo.js
import dotenv from "dotenv";
import mongoose from "mongoose";

// Cargamos .env AQUÍ, antes de leer process.env
dotenv.config();

const MONGO_URL = process.env.MONGO_URL;

console.log("DEBUG MONGO_URL =>", MONGO_URL);

if (!MONGO_URL) {
  console.error("❌ ERROR: MONGO_URL no está definido. Revisa tu archivo .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Conectado a MongoDB 🚀"))
  .catch((err) => console.log("Error de conexión:", err));

