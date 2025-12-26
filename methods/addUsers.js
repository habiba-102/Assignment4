const { readFile, writeFile } = require('../utils/fileHandler');

const addUser = (req, res) => {
  const { name, email, age } = req.body;
  
  const users = readFile();
  
  const emailExists = users.find(user => user.email === email);
  if (emailExists) {
    return res.status(409).json({ message: 'Email already exists.' });
  }
  
  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
    email,
    age
  };
  
  users.push(newUser);
  writeFile(users);
  
  res.status(201).json({ message: 'User added successfully', user: newUser });
};

module.exports = { addUser };