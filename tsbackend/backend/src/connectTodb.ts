  import mongoose from "mongoose"


  const  connectTodb = async ()=>{

      try{
        await mongoose.connect("mongodb://127.0.0.1:27017/ecommtype");
          console.log("connection is succesfull");

      }
      catch(error){

          console.log("connection is failes",error)
      }
  }
  export default connectTodb;