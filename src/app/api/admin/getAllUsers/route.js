import dbConnect from "@/lib/dbConnect";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import User from "@/models/userModels";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        await dbConnect();
        const userId = await getUserIdFromRequest(request);
        if (!userId) {
            return NextResponse.json(
                { message: "Unauthorized", success: false },
                { status: 401 }
            );
        }

        const existingAdmin = await User.findById(userId).select("-password");
        if (!existingAdmin || existingAdmin.role !== "admin") {
            return NextResponse.json(
                { message: "Forbidden", success: false },
                { status: 403 }
            );
        }

        const allUsers = await User.find().select("-password");
        return NextResponse.json(
            { message: "Users retrieved successfully", success: true, users: allUsers },
            { status: 200 }
        );
    } catch (error) {
        console.log(error);
        return NextResponse.json(
            { message: "Internal Server Error", success: false },
            { status: 500 }
        );
    }
}