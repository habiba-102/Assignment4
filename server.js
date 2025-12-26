const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const { addUser } = require("./methods/addUsers");
const { deleteUser } = require("./methods/deleteUsers");
const { updateUser } = require("./methods/updateUsers");
const { getAllUsers } = require("./methods/getAllUsers");
const { getUserById } = require("./methods/getUserByID");
const { getUserByName } = require("./methods/getByName");
const { filterUsersByAge } = require("./methods/filterWithMinAge");

app.post("/users", addUser);

app.patch("/users/:id", updateUser);

app.delete("/users/:id", deleteUser);

app.get("/users/getByName", getUserByName);
app.get("/users/filter", filterUsersByAge);
app.get("/users/:id", getUserById);
app.get("/users", getAllUsers);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});
