const { readFile } = require('../utils/fileHandler');

const getAllUsers = (req, res) => {
  const users = readFile();
  res.json(users);
};

module.exports = { getAllUsers };