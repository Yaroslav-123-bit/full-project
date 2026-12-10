const users = [
  {
    id: 1,
    username: "Ярослав",
  },
  {
    id: 2,
    username: "Олександр",
  },
  {
    id: 3,
    username: "Андрій",
  },
];

function getUsers(req, res) {
  res.render("users/index", { users });
}

function createUser(req, res) {
  const newUser = {
    id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
    username: req.body.username || "Новий користувач",
  };

  users.push(newUser);
  res.status(201).json(newUser);
}

function getUserById(req, res) {
  const user = users.find((item) => item.id === Number(req.params.userId));

  if (!user) {
    return res.status(404).send("Користувача не знайдено");
  }

  res.render("users/show", { user });
}

function updateUser(req, res) {
  const user = users.find((item) => item.id === Number(req.params.userId));

  if (!user) {
    return res.status(404).send("Користувача не знайдено");
  }

  user.username = req.body.username || user.username;

  res.json(user);
}

function deleteUser(req, res) {
  const userIndex = users.findIndex(
    (item) => item.id === Number(req.params.userId)
  );

  if (userIndex === -1) {
    return res.status(404).send("Користувача не знайдено");
  }

  users.splice(userIndex, 1);
  res.send("Користувача видалено");
}

export { getUsers, createUser, getUserById, updateUser, deleteUser };
