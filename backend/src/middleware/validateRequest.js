import { ApiError } from "../utils/ApiError.js";

/**
 * Validates req.body, req.query, and/or req.params against Zod schemas.
 * Usage: validateRequest({ body: myBodySchema, params: myParamsSchema })
 */
export function validateRequest(schemas = {}) {
  return (req, _res, next) => {
    const errors = {};

    for (const part of ["body", "query", "params"]) {
      if (!schemas[part]) continue;
      const result = schemas[part].safeParse(req[part]);
      if (!result.success) {
        errors[part] = result.error.flatten().fieldErrors;
      } else {
        req[part] = result.data;
      }
    }

    if (Object.keys(errors).length > 0) {
      return next(
        new ApiError(400, "Invalid request data", "INVALID_REQUEST", errors)
      );
    }

    return next();
  };
}
