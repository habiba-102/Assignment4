const { readFile } = require("../utils/fileHandler");

const getUserById = (req, res) => {
  const users = readFile();
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) return res.status(404).json({ message: "User not found." });
  res.json(user);
};

module.exports = { getUserById };
