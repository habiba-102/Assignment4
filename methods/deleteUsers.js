const { readFile, writeFile } = require('../utils/fileHandler');

const deleteUser = (req, res) => {
  const userId = Number(req.params.id);
  const users = readFile();
  
  const userIndex = users.findIndex(user => user.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User ID not found.' });
  }
  
  const deletedUser = users.splice(userIndex, 1)[0];
  writeFile(users);
  
  res.status(200).json({
    message: 'User deleted successfully.',
    user: deletedUser
  });
};

module.exports = { deleteUser };