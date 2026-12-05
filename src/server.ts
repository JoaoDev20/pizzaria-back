import express from "express";
import "dotenv/config";
import { categoryRouter } from "./routes/categoryRoutes";

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());
app.use("/category", categoryRouter);


app.get("/", (req, res) => {
    res.send("Hello World")
})

app.listen(port,() => {
    console.log("Servidor rodando na porta ", port)
});


