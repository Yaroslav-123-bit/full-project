function getArticles(req, res) {
    res.send("Get articles route");
  }
  
  function createArticle(req, res) {
    res.send("Post articles route");
  }
  
  function getArticleById(req, res) {
    res.send(`Get article by Id route: ${req.params.articleId}`);
  }
  
  function updateArticle(req, res) {
    res.send(`Put article by Id route: ${req.params.articleId}`);
  }
  
  function deleteArticle(req, res) {
    res.send(`Delete article by Id route: ${req.params.articleId}`);
  }
  
  export {
    getArticles,
    createArticle,
    getArticleById,
    updateArticle,
    deleteArticle
  };