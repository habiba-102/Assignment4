const { readFile } = require("../utils/fileHandler");

const getUserByName = (req, res) => {
  const name = req.query.name;
  const users = readFile();
  const user = users.find((u) => u.name.toLowerCase() === name.toLowerCase());

  if (!user) return res.status(404).json({ message: "User name not found." });

  res.json(user);
};

module.exports = { getUserByName };
