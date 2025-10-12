import app from "./index.js"

import { getAllTickets,changeUpdatedAt,createTicket } from "./routes/routes.js";

app.get("/api/ticket/all",async (request,response)=>{
   getAllTickets(request,response);
})
app.post("/api/ticket/raise",async (request,response)=>{
   createTicket(request,response);
})

app.patch("/api/ticket/update/:id",async (request,response)=> {
    changeUpdatedAt(request,response);
})


app.listen(3000,()=>{console.log("listening on port 3000")})