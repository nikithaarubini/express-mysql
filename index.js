import{ connect } from "./Db/db.js";
import express from "express"
import cors from 'cors'
import dotenv from 'dotenv'
import userRouter from "./Routes/userRoutes.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
// middlware
app.use(express.json())
app.use(cors())
//connectivity
connect()
// routes Definition
app.use("/api/users", userRouter);
// http://localhost:5000/api/users/signup
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})