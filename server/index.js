import express from 'express';
import cors from "cors";
import dotenv from 'dotenv';
import mongoose from 'mongoose';
dotenv.config();

const app = express();
const port =process.env.PORT || 5000;

app.use(cors());
app.use(express.json());



app.get("/",(req,res)=>{
    res.send("Fitness club server is running")
});

const connectDB= async()=>{
  try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Mongoo DB connected successfully`)
  }catch(error){
    console.log(`Error: ${error.message}`)
    process.exit(1);
  }
}
connectDB()

app.listen(port,()=>{
  console.log(`Server is running on port ${port}`)  
})