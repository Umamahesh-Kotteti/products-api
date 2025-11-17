const express = require("express");
const sequelize = require("./config/db");
const productRoutes = require("./routes/products");

const app = express();
app.use(express.json());

app.use("/products", productRoutes);

sequelize.sync().then(() => {
  console.log("Database connected & synchronized");
  app.listen(3000, () => console.log("Server running on port 3000"));
}).catch(err => console.log("DB Error:", err));
