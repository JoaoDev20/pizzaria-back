import { Router } from "express"; 
import * as categoryController from "../controllers/categoryController";

const categoryRouter = Router();

categoryRouter.get("/list", categoryController.listar);
categoryRouter.post("/create", categoryController.criar);
categoryRouter.get("/search/:id", categoryController.buscar)
categoryRouter.put("/update/:id", categoryController.atualizar)
categoryRouter.delete("/delete/:id", categoryController.excluir)


export { categoryRouter }