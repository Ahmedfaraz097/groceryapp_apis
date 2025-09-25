import pool from "../config/db.js";

const addGroceryItemData = async (itemData) => {
  const client = await pool.connect();
  try {
    const { itemName, count } = itemData;
    const result = await client.query(
      "INSERT INTO grocery (itemName, count) VALUES ($1, $2) RETURNING *",
      [itemName, count]
    );
    return result.rows[0];
  } catch (error) {
    console.error("Error adding grocery item:", error);
    throw error;
  } finally {
    client.release();
  }
};

const updateGroceryItem = async (itemId, count) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      "UPDATE grocery SET count = $2 WHERE id = $1 RETURNING *",
      [itemId, count]
    );
    return result.rows[0];
  } catch (error) {
    console.error("Error updating grocery item:", error);
    throw error;
  } finally {
    client.release();
  }
};

const removeGroceryItem = async (itemId) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      "DELETE FROM grocery WHERE id = $1 RETURNING *",
      [itemId]
    );
    return result.rows[0];
  } catch (error) {
    console.error("Error removing grocery item:", error);
    throw error;
  } finally {
    client.release();
  }
};


const getGroceryItems = async () => {
  const client = await pool.connect();
  try {
    const allGroceryItems = await client.query("SELECT * FROM grocery");
    return allGroceryItems.rows;
  } catch (error) {
    console.error("Error fetching grocery items:", error);
    throw error;
  } finally {
    client.release();
  }
};

export {
  addGroceryItemData,
  updateGroceryItem,
  removeGroceryItem,
  getGroceryItems,
};