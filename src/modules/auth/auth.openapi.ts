
import { registry } from "../../docs/registry";
import { registerSchema, loginSchema } from "./auth.schema";
import {
  loginResponseSchema,
  apiErrorSchema,
  registerResponseSchema,
  validationErrorSchema,
} from "./auth.response.schema";

registry.registerPath({
  method: "post",
  path: "/api/auth/register",
  tags: ["Authentication"],
  summary: "Register a customer",
  description: "Creates a new customer account. Public registration always assigns the CUSTOMER role.",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: registerSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: "Customer registered successfully",
      content: {
        "application/json": {
          schema: registerResponseSchema,
        },
      },
    },
    409: {
      description: "Email already registered",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
    422: {
      description: "Request validation failed",
      content: {
        "application/json": {
          schema: validationErrorSchema,
        },
      },
    },
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
  }
});

registry.registerPath({
  method: "post",
  path: "/api/auth/login",
  tags: ["Authentication"],
  summary: "Authenticate customer",
  description: "Validates customer credentials and returns a JWT access token.",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: loginSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: "Authentication successful",
      content: {
        "application/json": {
          schema: loginResponseSchema,
        },
      },
    },
    401: {
      description: "Invalid email or password",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
    422: {
      description: "Request validation failed",
      content: {
        "application/json": {
          schema: validationErrorSchema,
        },
      },
    },
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
  }
});
