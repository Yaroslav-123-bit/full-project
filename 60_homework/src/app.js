import express from "express";
import userRoutes from "./routes/userRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";

const app = express();

// Middleware для обробки вхідних даних
app.use(express.json());
app.use(express.text());

// Головний маршрут
app.get("/", (req, res) => {
  res.send("Get root route");
});

// Підключення маршрутів користувачів
app.use("/users", userRoutes);

// Підключення маршрутів статей
app.use("/articles", articleRoutes);

export default app;