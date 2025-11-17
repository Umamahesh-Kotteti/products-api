const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("ProductDB", "sa", "your_password", {
  host: "localhost",
  dialect: "mssql",
  dialectOptions: {
    options: {
      encrypt: false,
    }
  },
  logging: false
});

module.exports = sequelize;
