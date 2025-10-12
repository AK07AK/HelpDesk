import mongoose from "mongoose";

function connectToDB(){
    const dbURL = process.env.DB_URL;
    console.log(dbURL)

    mongoose.connect(dbURL.toString()).then(()=>{
        console.log("DB Connected Successfully")
    }).catch((err)=>{
        console.log("Something went wrong!",err);
    })
    
}

export {connectToDB};