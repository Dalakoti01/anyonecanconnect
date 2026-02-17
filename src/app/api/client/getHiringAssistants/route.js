import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import HiringAssistant from "@/models/hiringAssistantSchema";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        await dbConnect();
        const userId = await getUserIdFromRequest(request);

        if (!userId) {return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 }) }
        const allHiringAssistants = await HiringAssistant.find({status : "Accepted"}).populate("userDetails", "name email profile.profilePhoto");
        console.log("All Hiring Assistants:", allHiringAssistants)

        return NextResponse.json({success : true , message : "Hiring Assistants fetched successfully" , HiringAssistant : allHiringAssistants} , {status : 200})
        
    } catch (error) {
        console.log(error);
        return NextResponse.json({ success: false, message: "Failed to fetch proposals" }, { status: 500 })
        
    }
}