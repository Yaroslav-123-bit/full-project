
import { Router } from "express";

import {
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import basicAuth from "../middlewares/auth.js";
import validateUserInput from "../middlewares/validation.js";

const router = Router();

// Авторизація для всіх маршрутів користувачів
router.use(basicAuth);

// Отримання користувачів
router.get("/", getUsers);

// Створення користувача з перевіркою даних
router.post("/", validateUserInput, createUser);

// Отримання користувача за ID
router.get("/:userId", getUserById);

// Оновлення користувача з перевіркою даних
router.put("/:userId", validateUserInput, updateUser);

// Видалення користувача
router.delete("/:userId", deleteUser);

export default router;
