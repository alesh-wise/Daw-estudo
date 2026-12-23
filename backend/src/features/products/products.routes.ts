import { Router, type Request, type Response } from "express";
import { ProductsRepository } from "./products.repository.js";
import { ProductCategory } from "../../../../shared/types.js";
import type { Product } from "../../../../shared/types.js";
import { validateSchema } from "../../middlewares/validation.middleware.js";
import { productValidationSchema } from "./products.schema.js";
import {
  authenticateToken,
  requireRole,
} from "../../middlewares/auth.middleware.js";

const router = Router();
const productsRepository = new ProductsRepository();

router.get("/products", async (req: Request, res: Response) => {
  try {
    const products = await productsRepository.getAll();
    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({ message: "Erro interno ao servidor" });
  }
  return;
});

router.get("/products/:id", async (req: Request, res: Response) => {
  try {
    const productId = req.params.id;
    if (!productId) {
      return res.status(404).json({ message: "Produto inválido" });
    }

    const product = await productsRepository.getById(productId.toString());

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    res.status(200).json(product);
  } catch (error: any) {
    res.status(500).json({ message: "Erro interno ao procurar o produto." });
  }
});

router.post(
  "/products",
  authenticateToken,
  requireRole("admin"),
  validateSchema(productValidationSchema),
  async (req: Request, res: Response) => {
    try {
      const { id, name, supplier, price, category, stock, description } =
        req.body;

      const newId = `pdt-${Date.now()}`;

      const newProduct: Product = {
        id: newId,
        name,
        supplier,
        price: price,
        category: Number(category) as ProductCategory,
        stock,
        description,
      };

      const created = await productsRepository.create(newProduct);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(500).json({ message: "Erro interno ao gravar o produto" });
    }
  },
);

router.put(
  "/products/:id",
  authenticateToken,
  requireRole("admin"),
  validateSchema(productValidationSchema),
  async (req: Request, res: Response) => {
    try {
      const productId = req.params.id;
      if (!productId) {
        return res
          .status(404)
          .json({ message: "Não existe elemento com id associado" });
      }

      const { name, supplier, price, category, stock, description } = req.body;

      const changes: Partial<Product> = {};
      if (name !== undefined) changes.name = name;
      if (supplier !== undefined) changes.supplier = supplier;
      if (price !== undefined) changes.price = Number(price);
      if (category !== undefined)
        changes.category = Number(category) as ProductCategory;
      if (stock !== undefined) changes.stock = Number(stock);
      if (description !== undefined) changes.description = description;

      const updatedProduct = await productsRepository.update(
        productId.toString(),
        changes,
      );

      if (!updatedProduct) {
        return res.status(404).json({ message: "Produto não encontrado" });
      }

      return res.status(200).json({
        message: "Produto atualizado com sucesso",
        data: updatedProduct,
      });
    } catch (error: any) {
      res.status(500).json({ message: "Erro interno ao gravar o produto" });
    }
  },
);

router.delete(
  "/products/:id",
  authenticateToken,
  requireRole("admin"),
  async (req: Request, res: Response) => {
    try {
      const productId = req.params.id;
      if (!productId) {
        return res.status(404).json({ message: "Produto inválido" });
      }

      const deleted = await productsRepository.delete(productId.toString());

      if (!deleted) {
        return res
          .status(404)
          .json({ message: "Não existe elemento com id associado" });
      }
      return res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Erro interno do servidor" });
    }
  },
);

router.get("/events", (req: Request, res: Response) => {
  res.writeHead(200, {
    "content-type": "text/event-stream",
    "cache-control": "no-cache",
    connection: "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });

  res.write(
    `data: ${JSON.stringify({ message: "Bem vindo ao stream de notificações do supermercado!" })}\n\n`,
  );
  res.flush(); // força o envio imediato (o middleware compression faz buffer)

  const interval = setInterval(async () => {
    try {
      const products = await productsRepository.getAll();
      if (products.length === 0) return;

      const product = products[Math.floor(Math.random() * products.length)];
      if (!product) return;

      const notification = {
        type: "sale",
        name: product.name,
        timestamp: new Date().toLocaleString("pt-PT"),
        message: `Vendido: ${product.name} `,
      };

      res.write(
        `data: ${JSON.stringify({ message: notification.message + ` às ${notification.timestamp}` })}\n\n`,
      );
      res.flush();
    } catch (error) {
      console.error("Erro ao enviar notificação", error);
    }
  }, 5000);

  req.on("close", () => {
    clearInterval(interval);
  });
});

export default router;