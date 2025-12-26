const fs = require("fs");
const { resolve } = require("path");

const absPath = resolve("./users.json");

const readFile = () => {
  try {
    const data = fs.readFileSync(absPath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

let users = readFile();
console.log("Initial users:", users);

const writeFile = (users) => {
  fs.writeFileSync(absPath, JSON.stringify(users), "utf8");
};

module.exports = {
  readFile,
  writeFile,
};
