import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "94535Bueno API",
      version: "1.0.0",
      description: "Documentación API - Módulo Users",
    },
    servers: [{ url: "http://localhost:8080", description: "Local" }],
  },
  apis: ["./src/docs/**/*.yaml"],
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);

