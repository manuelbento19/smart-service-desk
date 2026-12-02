import "../modules/auth/auth.openapi";
import "../modules/complaints/complaint.openapi";

import {
  OpenApiGeneratorV31,
} from "@asteasolutions/zod-to-openapi";
import "../modules/auth/auth.openapi";

import { registry } from "./registry";

const generator = new OpenApiGeneratorV31(
  registry.definitions
);

export const swaggerDocument = generator.generateDocument({
  openapi: "3.1.0",
  info: {
    title: "Smart Service Desk API",
    version: "1.0.0",
    description:
      "REST API for customer complaint management and support operations.",
  },
});
