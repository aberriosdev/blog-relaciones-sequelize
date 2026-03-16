require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "postgres",
    port: process.env.DB_PORT
  }
);

async function conectarDB() {
  try {
    await sequelize.authenticate();
    console.log("Conectado a PostgreSQL");
  } catch (error) {
    console.error("Error de conexión:", error);
  }
}

conectarDB();

module.exports = sequelize;