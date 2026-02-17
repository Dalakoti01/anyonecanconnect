import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import User from "@/models/userModels";
import userSupportModel from "@/models/userSupportModel";
import { NextResponse } from "next/server";

export async function PATCH (request){
    try {
        await dbConnect();
        const userId = await getUserIdFromRequest(request);
        if(!userId){
            return NextResponse.json({message : "Auth Token is missing",success : false},{status:401})
        }
        const existingAdmin = await User.findById(userId).select("role");
        if(!existingAdmin || existingAdmin.role !== "admin"){
            return NextResponse.json({message : "Forbidden",success : false},{status : 403})
        }

        const {supportTicketId} = await request.json();
        if(!supportTicketId){
            return NextResponse.json({message : "Support Ticket Id is Required",success : false},{status : 400})
        }


        const supportTicket = await userSupportModel.findById(supportTicketId);
        supportTicket.status = "Resolved";
        supportTicket.isRead = true;
        await supportTicket.save();

        return NextResponse.json({message : "Support Ticket Resolved",success : true},{status : 200});

            i
    } catch (error) {
        console.log(error);
        return NextResponse.json({message : "Internal Server Error",success : false},{status : 500})
    }
}