import {addGroceryItemData,updateGroceryItem,removeGroceryItem,getGroceryItems} from "../models/groceryService.js";

const addGroceryItem = async (req, res) => {
  try {
    console.log(req.body)
    const grocerydata =req.body;
    const Item = await addGroceryItemData(grocerydata);
    res.status(201).json(Item);
  } catch (error) {
    res.status(500).json('error while adding grocery item',error.message);
  }
};

const updateCountGroceryItem = async (req, res) => {
  try {
    const groceryItemId = req.params.id;
    const groceryItemCount = req.body.count
    const updateItem = await updateGroceryItem(groceryItemId,groceryItemCount);
    res.status(200).json(updateItem);
  } catch (error) {
    res.status(500).json('error while updating grocery item',error.message);
  }
};

const deleteGroceryItem = async (req, res) => {
  try {
    const groceryItemId = req.params.id;
    const deleteItem = await removeGroceryItem(groceryItemId);
    if (deleteItem) {
      res.status(200).json(deleteItem);
    } else {
      res.status(404).json({ error: "Item not found" });
    }
  } catch (error) {
    res.status(500).json('error while deleting grocery item',error.message);
  }
};

const getAllGroceryItems = async (req, res) => {
  try {
    const groceryItems = await getGroceryItems();
    res.status(200).json(groceryItems);
  } catch (error) {
    res.status(500).json('error while fetxhing grocery item from the list',error.message);
  }
};

export { addGroceryItem, updateCountGroceryItem, deleteGroceryItem, getAllGroceryItems };