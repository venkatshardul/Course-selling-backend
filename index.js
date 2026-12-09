import express from "express";
import authrouter from "./src/routes/userroutes";
import Courserouter from "./src/routes/courseroute";
import mongoose from "mongoose";

const app=express();

app.use(express.json());
//.use can also be used for the passing the request for the other routes
app.use("/api/v1/auth",authrouter);

app.use("/api/v1/course",Courserouter);




try{
    await mongoose.connect("mongodb+srv://hisenlucifer_db_user:vJOA82FUmuJFNIpd@cluster0.lu6icgp.mongodb.net/")
    console.log("MongoDb connected");

  
app.listen(3000,()=>{
    console.log("server is running ar port 3000")
});
}
catch(err){
    console.error("Could not connect to MongoDB",err);
    process.exit(1);
}