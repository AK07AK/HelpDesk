import app from "./index.js"

import Ticket from "./models/Ticket.js";


app.get("/api/ticket/all",async (request,response)=>{
    const data = await Ticket.find();
    if(!data)
        return response.status(404).json({message:"No tickets found"})
    return response.status(200).json({message:"success",data:data})

})
app.post("/api/ticket/raise",async (request,response)=>{
    const data = request.body;
    if(!data)
        return response.status(400).json({message:"Bad request"});
        await Ticket.save();

})

app.listen(3000,()=>{console.log("listening on port 3000")})