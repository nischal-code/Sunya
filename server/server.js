import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { sendMail } from './CustomerMessage.js'
import connectDB from './config/DB.js'
import User from "./models/enquiry.model.js";
import { sendOwnerMessage } from './ownerMessage.js'

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());


app.get("/", (req, res) => {
  res.send("API is running...");
});


app.post("/feeding",(req,res)=>{
    let data = req.body;
    let newUser = new User({
        name:data.fullName,
        email:data.email,
        phone:data.phone,
        message:data.message,
        services:data.services
    });
    newUser.save().then(()=>{
    res.send({
        status:1,
        message:"data saved successfully",
    })
  console.log(data)
  sendMail(data.email,'Thank You for Contacting Us.',data.fullName)
  sendOwnerMessage(data.fullName,data.email,data.phone,data.services,data.message)
}).catch((err)=>{
        res.send({
        status:0,
        message:err
    })
    })
      
})
const PORT = process.env.PORT || 8000;

const startServer = async() => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.log("MongoDB connection failed:", err);
  }
};
startServer();