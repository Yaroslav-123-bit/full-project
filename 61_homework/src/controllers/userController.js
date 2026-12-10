function getUsers(req, res) {
    res.send("Get users route");
  }
  
  function createUser(req, res) {
    res.send("Post users route");
  }
  
  function getUserById(req, res) {
    res.send(`Get user by Id route: ${req.params.userId}`);
  }
  
  function updateUser(req, res) {
    res.send(`Put user by Id route: ${req.params.userId}`);
  }
  
  function deleteUser(req, res) {
    res.send(`Delete user by Id route: ${req.params.userId}`);
  }
  
  export {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
  };