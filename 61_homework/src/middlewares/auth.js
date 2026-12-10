function basicAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  // Якщо користувач уже авторизований через сесію
  if (req.session?.isAuthenticated) {
    return next();
  }

  // Якщо немає ні активної сесії, ні заголовка
  if (!authHeader) {
    return res.status(401).send("Access denied. No credentials sent.");
  }

  // Зберігаємо стан авторизації
  req.session.isAuthenticated = true;

  next();
}

export default basicAuth;
