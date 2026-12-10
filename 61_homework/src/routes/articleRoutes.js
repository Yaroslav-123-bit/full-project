import { Router } from "express";

import {
  getArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle,
} from "../controllers/articleController.js";

import checkArticleAccess from "../middlewares/articleAccess.js";

const router = Router();

// Перевірка доступу для всіх маршрутів статей
router.use(checkArticleAccess);

// Отримання статей
router.get("/", getArticles);

// Створення статті
router.post("/", createArticle);

// Отримання статті за ID
router.get("/:articleId", getArticleById);

// Оновлення статті
router.put("/:articleId", updateArticle);

// Видалення статті
router.delete("/:articleId", deleteArticle);

export default router;
