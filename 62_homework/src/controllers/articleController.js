
const articles = [
  {
    id: 1,
    title: "Основи програмування",
    content: "Вступ до програмування та основні поняття розробки програмного забезпечення.",
  },
  {
    id: 2,
    title: "Розробка вебзастосунків",
    content: "Основи створення вебзастосунків за допомогою Node.js та Express.",
  },
  {
    id: 3,
    title: "Шаблонізатори PUG та EJS",
    content: "Використання шаблонізаторів для динамічного формування HTML-сторінок.",
  },
];

function getArticles(req, res) {
  res.render("articles/index", { articles });
}

function createArticle(req, res) {
  const newArticle = {
    id: articles.length
      ? Math.max(...articles.map((article) => article.id)) + 1
      : 1,
    title: req.body.title || "Нова стаття",
    content: req.body.content || "Вміст статті відсутній.",
  };

  articles.push(newArticle);
  res.status(201).json(newArticle);
}

function getArticleById(req, res) {
  const article = articles.find(
    (item) => item.id === Number(req.params.articleId),
  );

  if (!article) {
    return res.status(404).send("Статтю не знайдено");
  }

  res.render("articles/show", { article });
}

function updateArticle(req, res) {
  const article = articles.find(
    (item) => item.id === Number(req.params.articleId),
  );

  if (!article) {
    return res.status(404).send("Статтю не знайдено");
  }

  article.title = req.body.title || article.title;
  article.content = req.body.content || article.content;

  res.json(article);
}

function deleteArticle(req, res) {
  const articleIndex = articles.findIndex(
    (item) => item.id === Number(req.params.articleId),
  );

  if (articleIndex === -1) {
    return res.status(404).send("Статтю не знайдено");
  }

  articles.splice(articleIndex, 1);
  res.send("Статтю видалено");
}

export {
  getArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle,
};
