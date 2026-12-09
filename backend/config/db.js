import mongoose from "mongoose";
async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB atlas connected successfully");
        return true;
    }catch(error){
        console.log("database connection failed");
        console.log(error.message);
        return false;
    }
}
export default connectDB; 