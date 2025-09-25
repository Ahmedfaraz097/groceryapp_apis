import express from 'express';
import {addGroceryItem,updateCountGroceryItem,deleteGroceryItem,getAllGroceryItems} from "../controllers/groceryController.js";
const groceryRouter = express.Router();

groceryRouter.post("/groceryApp/addGroceryItem", addGroceryItem);
groceryRouter.patch("/groceryApp/updateCountGroceryItems/:id", updateCountGroceryItem);
groceryRouter.delete("/groceryApp/deleteGroceryItem/:id", deleteGroceryItem);
groceryRouter.get("/groceryApp/getAllGroceryItems", getAllGroceryItems);

export default groceryRouter;