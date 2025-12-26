const { readFile, writeFile } = require("../utils/fileHandler");

const updateUser = (req, res) => {
  const { name, email, age } = req.body;
  const userID = Number(req.params.id);

  const users = readFile();
  const userIndex = users.findIndex((user) => user.id === userID);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User ID not found." });
  }

  if (name === undefined && email === undefined && age === undefined) {
    return res.status(400).json({ message: "No fields provided to update." });
  }

  let message;

  if (name !== undefined) {
    users[userIndex].name = name;
    message = "User name updated successfully.";
  } else if (email !== undefined) {
    users[userIndex].email = email;
    message = "User email updated successfully.";
  } else if (age !== undefined) {
    users[userIndex].age = Number(age);
    message = "User age updated successfully.";
  }

  writeFile(users);

  res.status(200).json({
    message,
    user: users[userIndex],
  });
};

module.exports = { updateUser };
