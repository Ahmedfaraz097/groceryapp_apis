import express from 'express';
import dotenv from 'dotenv';
import groceryRoute from './routes/groceryRoute.js';
import createGroceryTable from './data/createGroceryTable.js';
// for config .env variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
// for checking and creating table in db
createGroceryTable();

// Routes
// app.get('/',(req,res)=>{
//     res.send('hello world')
// })
app.use('/api', groceryRoute);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});