import express from "express";
import "dotenv/config";
import { categoryRouter } from "./routes/categoryRoutes";
import { productRouter } from "./routes/productRoutes";
import { productSizeRouter } from  "./routes/productSizeRoutes";

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());
app.use("/category", categoryRouter);
app.use("/product", productRouter);
app.use("/productSize", productSizeRouter);


app.get("/", (req, res) => {
    res.send("Hello World")
})

app.listen(port,() => {
    console.log("Servidor rodando na porta ", port)
});


