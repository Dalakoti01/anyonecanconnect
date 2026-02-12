import dbConnect from "@/lib/dbConnect";
import User from "@/models/userModels";
import { getUserIdFromRequest } from "@/lib/getUserIdFromRequest";
import { parseForm } from "@/lib/parseForm";
import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { Readable } from "stream";

export const config = {
  api: {
    bodyParser: false,
  },
};

// Convert Web Request → Node.js Readable stream
function toNodeReadable(webRequest) {
  const reader = webRequest.body.getReader();
  return new Readable({
    async read() {
      const { done, value } = await reader.read();
      if (done) return this.push(null);
      this.push(value);
    },
  });
}

export async function POST(req) {
  await dbConnect();

  try {
    const userId = await getUserIdFromRequest(req);
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "User not authenticated" },
        { status: 401 }
      );
    }

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    const nodeReq = toNodeReadable(req);
    nodeReq.headers = Object.fromEntries(req.headers);

    const { files } = await parseForm(nodeReq);

    // Object that will ONLY contain updated fields
    const updatedFields = {};

    /* ---------------- PROFILE PHOTO ---------------- */
    if (files?.profilePhoto) {
      const file = Array.isArray(files.profilePhoto)
        ? files.profilePhoto[0]
        : files.profilePhoto;

      const upload = await cloudinary.uploader.upload(file.filepath, {
        resource_type: "image",
        public_id: `profile_photo/${Date.now()}`,
        access_mode: "public",
      });

      user.profile.profilePhoto = upload.secure_url;
      updatedFields.profilePhoto = upload.secure_url;

      user.profileCompletion += 15;
    }

    /* ---------------- RESUME ---------------- */
    if (files?.resume) {
      const file = Array.isArray(files.resume)
        ? files.resume[0]
        : files.resume;

      const upload = await cloudinary.uploader.upload(file.filepath, {
        resource_type: "auto",
        public_id: `resume/${Date.now()}`,
        access_mode: "public",
      });

      user.skillProfile.resume = upload.secure_url;
      user.skillProfile.resumeOriginalName = file.originalFilename;

      updatedFields.resume = upload.secure_url;
      updatedFields.resumeOriginalName = file.originalFilename;

      user.profileCompletion += 10;
    }

    if (user.profileCompletion > 100) {
      user.profileCompletion = 100;
    }

    updatedFields.profileCompletion = user.profileCompletion;

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Files uploaded successfully",
      user: updatedFields, // ✅ ONLY updated data
    });
  } catch (error) {
    console.error("File upload error:", error);
    return NextResponse.json(
      { success: false, message: "Error uploading files" },
      { status: 500 }
    );
  }
}
