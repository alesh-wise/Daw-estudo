import type { JSONSchemaType } from "ajv";
import { ProductCategory } from "../../../../shared/types.js";
import type { Product } from "../../../../shared/types.js";
export const productValidationSchema: JSONSchemaType<Omit<Product, "id">> = {
  type: "object",
  properties: {
    name: {
      type: "string",
      minLength: 1,
    },
    supplier: {
      type: "string",
      minLength: 1,
    },
    price: {
      type: "number",
      exclusiveMinimum: 0,
    },
    category: {
      type: "integer",
      enum: Object.values(ProductCategory).filter(
        (v): v is ProductCategory => typeof v === "number",
      ),
    },
    stock: {
      type: "integer",
      minimum: 0,
    },
    description: {
      type: "string",
      nullable: true,
    },
  },
  required: ["name", "supplier", "price", "category", "stock"],
  additionalProperties: false,
};