import express from 'express';
import { connectDatabase } from "./config/connectDatabase.js";
import postRouter from "./routes/postRouter.js"
import dotenv from "dotenv";
dotenv.config();
connectDatabase()

const app = express();

app.use(express.json());



app.use('/posts', postRouter);

app.get('/', (req, res) => res.send('Post API running'));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port  3000`);
});
