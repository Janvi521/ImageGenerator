// import mongoose from "mongoose";
// import dotenv from "dotenv";


// dotenv.config();


//   const connectDB= mongoose.connect(process.env.DB_URL)
// .then(()=>{
//     console.log("DATA BASE CONNECTED");
// })
// .catch((er)=>{
//     console.log("DATA BASE NOT CONNECTED",er);
// })


//  export default  connectDB;

// db.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("DATABASE CONNECTED");
  } catch (err) {
    console.error("DATABASE NOT CONNECTED", err);
    process.exit(1); // Exit process on DB failure
  }
};

export default connectDB;
