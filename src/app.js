// src/app.js
import express from "express";

import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";
import mocksRouter from "./routes/mocks.router.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";
import adoptionRouter from "./routes/adoption.router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "94535Bueno API running",
    docs: "/apidocs",
    endpoints: ["/api/users", "/api/pets", "/api/mocks", "/api/adoptions"]
  });
});

app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/api/mocks", mocksRouter);
app.use("/apidocs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/adoptions", adoptionRouter);

export default app;
