const { readFile } = require("../utils/fileHandler");

const filterUsersByAge = (req, res) => {
  const minAge = Number(req.query.age);

  if (!minAge)
    return res.status(400).json({ message: "Age parameter is required." });

  const users = readFile();
  const filteredUsers = users.filter((user) => user.age >= minAge);

  res.json(filteredUsers);
};

module.exports = { filterUsersByAge };
