import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import sessionMiddleware from "./middlewares/session.js";
import logRequests from "./middlewares/logger.js";
import errorHandler from "./middlewares/errorHandler.js";

import userRoutes from "./routes/userRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Налаштування шаблонізаторів
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");
app.engine("ejs", (await import("ejs")).__express);

// Статичні файли CSS
app.use(express.static(path.join(__dirname, "public")));

// Логування
app.use(logRequests);

// Обробка вхідних даних
app.use(express.json());
app.use(express.text());

// Сесії
app.use(sessionMiddleware);

// Головна сторінка
app.get("/", (req, res) => {
  res.send("Get root route");
});

// Маршрути користувачів
app.use("/users", userRoutes);

// Маршрути статей
app.use("/articles", articleRoutes);

// Завершення сесії
app.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }

    res.clearCookie("connect.sid");
    res.send("Session ended successfully");
  });
});

// Обробник помилок
app.use(errorHandler);

export default app;
