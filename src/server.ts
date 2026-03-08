import express from "express";
import { homeRoute } from "./routes/home";

const app = express();

app.get("/", homeRoute);

app.listen(3001, () => {
    console.log("Server running at http://localhost:3001");
});