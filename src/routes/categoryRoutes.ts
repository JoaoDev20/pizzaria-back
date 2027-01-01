import { Router } from "express"; 
import * as categoryController from "../controllers/categoryController";

const categoryRouter = Router();

categoryRouter.get("/list", categoryController.list);
categoryRouter.post("/create", categoryController.create);
categoryRouter.get("/search/:id", categoryController.search)
categoryRouter.put("/update/:id", categoryController.update)
categoryRouter.delete("/remove/:id", categoryController.remove)


export { categoryRouter }