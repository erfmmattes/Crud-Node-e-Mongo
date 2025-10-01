import { Express } from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

export const setupSwagger = (app: Express) => {
  const options = {
    definition: {
      openapi: "3.0.0",
      info: {
        title: "Node Mongo CRUD API",
        version: "1.0.0",
        description: "API de CRUD de usuários com Node.js, Express e MongoDB",
      },
      servers: [
        {
          url: "http://localhost:3000",
          description: "Servidor local",
        },
      ],
      components: {
        schemas: {
          UserRequest: {
            type: "object",
            required: ["name", "email"],
            properties: {
              name: { type: "string", description: "Nome do usuário" },
              email: { type: "string", description: "Email do usuário" },
            },
            example: {
              name: "Teste",
              email: "teste@teste.com",
            },
          },
          UserResponse: {
            type: "object",
            properties: {
              _id: { type: "string" },
              name: { type: "string" },
              email: { type: "string" },
            },
            example: {
              _id: "64f1c2f5e5f1e3a1b2c3d4e5",
              name: "Teste",
              email: "teste@teste.com",
            },
          },
          UserListResponse: {
            type: "array",
            items: { $ref: "#/components/schemas/UserResponse" },
          },
          ErrorResponse: {
            type: "object",
            properties: {
              message: { type: "string" },
            },
            example: {
              message: "Usuário não encontrado",
            },
          },
        },
      },
      paths: {
        "/api/users": {
          post: {
            summary: "Cria um novo usuário",
            tags: ["Users"],
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/UserRequest" },
                },
              },
            },
            responses: {
              201: {
                description: "Usuário criado",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/UserResponse" },
                  },
                },
              },
              400: {
                description: "Dados inválidos ou email já existe",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                  },
                },
              },
            },
          },
          get: {
            summary: "Lista todos os usuários",
            tags: ["Users"],
            responses: {
              200: {
                description: "Lista de usuários",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/UserListResponse" },
                  },
                },
              },
            },
          },
        },

        "/api/users/{id}": {
          get: {
            summary: "Retorna um usuário pelo ID",
            tags: ["Users"],
            parameters: [
              {
                name: "id",
                in: "path",
                required: true,
                schema: { type: "string" },
                description: "ID do usuário",
              },
            ],
            responses: {
              200: {
                description: "Usuário encontrado",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/UserResponse" },
                  },
                },
              },
              404: {
                description: "Usuário não encontrado",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                  },
                },
              },
              400: {
                description: "ID inválido",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                  },
                },
              },
            },
          },

          put: {
            summary: "Atualiza um usuário pelo ID",
            tags: ["Users"],
            parameters: [
              { name: "id", in: "path", required: true, schema: { type: "string" } },
            ],
            requestBody: {
              required: true,
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/UserRequest" } },
              },
            },
            responses: {
              200: {
                description: "Usuário atualizado",
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/UserResponse" } },
                },
              },
              400: {
                description: "Dados inválidos",
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } },
                },
              },
              404: {
                description: "Usuário não encontrado",
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } },
                },
              },
            },
          },

          delete: {
            summary: "Remove um usuário pelo ID",
            tags: ["Users"],
            parameters: [
              { name: "id", in: "path", required: true, schema: { type: "string" } },
            ],
            responses: {
              204: { description: "Usuário removido" },
              404: {
                description: "Usuário não encontrado",
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } },
                },
              },
              400: {
                description: "ID inválido",
                content: {
                  "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } },
                },
              },
            },
          },
        },
      },
    },
    apis: [],
  };

  const specs = swaggerJsdoc(options);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
};