import type { Request, Response, NextFunction } from "express";
import { Ajv, type Schema } from "ajv";
import addFormats from "ajv-formats";
const ajv = new Ajv({ allErrors: true });
addFormats.default(ajv);

/**
* Middleware de ordem superior que compila um schema e valida o req.body do
pedido.
*/
export const validateSchema = (schema: Schema) => {
  const validate = ajv.compile(schema);
  return (req: Request, res: Response, next: NextFunction) => {
    const valid = validate(req.body);

    if (!valid) {
      return res.status(400).json({
        message: "Validation error",
        erros: validate.errors,
      });
    }
    next();
  };
};