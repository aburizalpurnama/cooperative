// database.ts
import { Sequelize } from "sequelize"
import { SQLDatabase } from "encore.dev/storage/sqldb"

// Create SQLDatabase instance with migrations configuration
const DB = new SQLDatabase("encore_sequelize_test", {
  migrations: "./migrations",
})

// Initialize Sequelize with the connection string
export const sequelize = new Sequelize(DB.connectionString)
