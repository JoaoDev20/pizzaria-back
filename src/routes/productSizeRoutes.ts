import { Router } from "express";
import * as productSizeController from "../controllers/productSizeController";

const productSizeRouter = Router();

productSizeRouter.get("/", productSizeController.list);
productSizeRouter.get("/search/:id", productSizeController.search);
productSizeRouter.post("/create", productSizeController.create);
productSizeRouter.put("/update/:id", productSizeController.update);
productSizeRouter.delete("/remove/:id", productSizeController.remove);

export { productSizeRouter };