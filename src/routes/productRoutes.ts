import { Router } from "express";
import * as productController from "../controllers/productController";

const productRouter = Router();

productRouter.get("/list", productController.list);
productRouter.post("/create", productController.create);
productRouter.get("/search/:id", productController.search);
productRouter.put("/update/:id", productController.update);
productRouter.delete("/remove/:id", productController.remove);


export { productRouter }