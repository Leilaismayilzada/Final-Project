const bcyprt = require("bcrypt");

const HashPassword = (password) => {
  const hashPassword = bcyprt.hashSync(password, 10);
  return hashPassword;
};

module.exports = { HashPassword };