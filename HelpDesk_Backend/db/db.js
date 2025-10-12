import mongoose from "mongoose";

function connectToDB(){
    const dbURL = process.env.DB_URL;

    mongoose.connect('mongodb+srv://arun:G1XuI4toiCLzIAWt@course.9f2q6.mongodb.net/?retryWrites=true&w=majority&appName=Course').then(()=>{
        console.log("DB Connected Successfully")
    }).catch((err)=>{
        console.log("Something went wrong!",err);
    })
    
}

export {connectToDB};