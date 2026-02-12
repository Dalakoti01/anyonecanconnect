import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        await dbConnect();
        
        
    } catch (error) {
        console.log(error);
        return NextResponse.json({ success: false, message: "Failed to fetch proposals" }, { status: 500 })
        
    }
}