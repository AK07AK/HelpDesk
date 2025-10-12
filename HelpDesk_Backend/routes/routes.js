import Ticket  from "../models/Ticket.js";


//POST
export const createTicket = async (request,response)=>{
    try {
        const data = request.body;
        const ticket = await Ticket.create({
            title:data.title,
            description:data.description,
            status:data.status,
            createdBy:data.createdBy,
            assignedTo:data.assignedTo,
            dueDate:data.dueDate,
            createdAt:data.createdAt,
            updatedAt:data.updatedAt
        })
        response.status(201).json({message:"success",data:ticket});
    } catch (error) {
        console.error(error);
        response.status(400).json({message:"error",error:error.message})
    }
}

//GET
export const getAllTickets = async (request,response)=>{
    try {
        const tickets = await Ticket.find();
        return response.status(200).json({message:"success",tickets:tickets});
    } catch (error) {
        return response.status(404).json({message:"not found",error:error.message});
    }
}

//patch
export const changeUpdatedAt = async(request,response)=>{
    try {
        const {id} = request.params;
        const {updatedAt} = request.body;
        const ticket = await Ticket.findById(id);
        if(!ticket)
            return response.status(404).json({message:"notfound"});
        ticket.updatedAt = updatedAt;
        await ticket.save();
        
        return response.status(200).json({message:"success",ticket:ticket}); 
    } catch (error) {
        console.error(error)
        return response.status(400).json({message:"error",error:error.message})
    }
}
