export class Ticket{
    title:string='';
    description:string='';
    status:string='';
    createdBy:string='';
    createdAt:Date=new Date();
    updatedAt:Date=new Date();

    constructor(title:string,description:string,createdBy:string)
    {
        this.title=title;
        this.description = description;
        this.status='PENDING';
        this.createdBy = createdBy;
        this.createdAt=new Date();
        this.updatedAt = new Date();
      


    }

}