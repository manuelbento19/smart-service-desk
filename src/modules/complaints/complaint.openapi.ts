
import { registry, bearerAuth } from "../../docs/registry";
import {
  createComplaintSchema,
  listComplaintsSchema,
  cursorComplaintsSchema,
  updateComplaintStatusSchema,
  complaintParamsSchema,
} from "./complaint.schema";
import { z } from "../../docs/zod";

import {
  complaintResponseSchema,
  complaintsListResponseSchema,
  complaintsCursorResponseSchema,
} from "./complaint.response.schema";

import {
  apiErrorSchema,
  validationErrorSchema,
} from "../auth/auth.response.schema";

const unauthorizedResponse = {
  description: "Authentication required or invalid token",
  content: {
    "application/json": {
      schema: apiErrorSchema,
    },
  },
};

const validationResponse = {
  description: "Request validation failed",
  content: {
    "application/json": {
      schema: validationErrorSchema,
    },
  },
};

const notFoundResponse = {
  description: "Complaint not found",
  content: {
    "application/json": {
      schema: apiErrorSchema,
    },
  },
};

const conflictResponse = {
  description: "Complaint was modified by another user",
  content: {
    "application/json": {
      schema: apiErrorSchema,
    },
  },
};

const security = [{ [bearerAuth.name]: [] }];

// POST /api/complaints
registry.registerPath({
  method: "post",
  path: "/api/complaints",
  tags: ["Complaints"],
  summary: "Create a complaint",
  description: "Creates a complaint associated with the authenticated user.",
  security,
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: createComplaintSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: "Complaint created successfully",
      content: {
        "application/json": {
          schema: complaintResponseSchema,
        },
      },
    },
    401: unauthorizedResponse,
    422: validationResponse,
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
  },
});

// GET /api/complaints
registry.registerPath({
  method: "get",
  path: "/api/complaints",
  tags: ["Complaints"],
  summary: "List complaints",
  description:
    "Returns complaints visible to the authenticated user, with optional filters and offset pagination.",
  security,
  request: {
    query: listComplaintsSchema,
  },
  responses: {
    200: {
      description: "Complaints retrieved successfully",
      content: {
        "application/json": {
          schema: complaintsListResponseSchema,
        },
      },
    },
    401: unauthorizedResponse,
    422: validationResponse,
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
  },
});

// GET /api/complaints/cursor
registry.registerPath({
  method: "get",
  path: "/api/complaints/cursor",
  tags: ["Complaints"],
  summary: "List complaints using cursor pagination",
  description:
    "Returns complaints using cursor-based pagination, ordered by creation date and ID in descending order.",
  security,
  request: {
    query: cursorComplaintsSchema,
  },
  responses: {
    200: {
      description: "Complaints retrieved successfully",
      content: {
        "application/json": {
          schema: complaintsCursorResponseSchema,
        },
      },
    },
    401: unauthorizedResponse,
    422: validationResponse,
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
  },
});

// GET /api/complaints/{id}
registry.registerPath({
  method: "get",
  path: "/api/complaints/{id}",
  tags: ["Complaints"],
  summary: "Get a complaint by ID",
  description:
    "Returns a complaint by its ID. Customers can only access their own complaints.",
  security,
  request: {
    params: complaintParamsSchema,
  },
  responses: {
    200: {
      description: "Complaint retrieved successfully",
      content: {
        "application/json": {
          schema: complaintResponseSchema,
        },
      },
    },
    401: unauthorizedResponse,
    404: notFoundResponse,
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
  },
});

// PATCH /api/complaints/{id}/status
registry.registerPath({
  method: "patch",
  path: "/api/complaints/{id}/status",
  tags: ["Complaints"],
  summary: "Update complaint status",
  description:
    "Updates the status of a complaint. Only authenticated agents can perform this operation. Requires the current complaint version.",
  security,
  request: {
    params: complaintParamsSchema,
    body: {
      required: true,
      content: {
        "application/json": {
          schema: updateComplaintStatusSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: "Complaint status updated successfully",
      content: {
        "application/json": {
          schema: complaintResponseSchema,
        },
      },
    },
    401: unauthorizedResponse,
    403: {
      description: "Agent role required",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
    404: notFoundResponse,
    409: conflictResponse,
    422: validationResponse,
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: apiErrorSchema,
        },
      },
    },
  },
});
