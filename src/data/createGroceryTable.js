import pool from "../config/db.js";

const createGroceryTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS grocery (
      id SERIAL PRIMARY KEY,
      itemName VARCHAR(100) NOT NULL,
      count INTEGER NOT NULL DEFAULT 1,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const user = await pool.connect();

  try {
    await user.query(query);
  } catch (error) {
    console.error("Error creating grocery table:", error);
    throw error;
  } finally {
    user.release();
  }
};

export default createGroceryTable;