import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import Mentorship from "@/models/mentorshipSchema";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        await dbConnect();
        const userId = await getUserIdFromRequest(request);
        if (!userId) {
            return NextResponse.json({ message: "Unauthorized",success:false }, { status: 401 });
        }

        const existingAdmin = await User.findById(userId).select("role");
        if (!existingAdmin || existingAdmin.role !== "admin") {
            return NextResponse.json({ message: "Forbidden",success:false }, { status: 403 });
        }

        const allMentors = await Mentorship.find().populate("userId", "fullName email profile.profilePhoto");

        return NextResponse.json({ message: "Mentors retrieved successfully",success:true, allMentors }, { status: 200 });
        
    } catch (error) {
        console.log(error);
        return NextResponse.json({message : "Something went wrong",success : false}, {status: 500});
    }
}