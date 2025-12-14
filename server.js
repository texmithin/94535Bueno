import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";
import "./src/config/mongo.js";

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});



