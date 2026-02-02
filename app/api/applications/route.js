import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Application from "@/models/Application";
import cloudinary from "@/lib/cloudinary";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

// Helper function to verify admin
async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");

  if (!token) {
    return false;
  }

  try {
    jwt.verify(token.value, process.env.JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

// GET all applications
export async function GET(request) {
  try {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    await dbConnect();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const degree = searchParams.get("degree");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    let query = {};

    if (status && status !== "all") {
      query.status = status;
    }

    if (degree) {
      query.degree = degree;
    }

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { university: { $regex: search, $options: "i" } },
      ];
    }

    const total = await Application.countDocuments(query);
    const applications = await Application.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return NextResponse.json({
      success: true,
      data: applications,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}

// POST new application (public - from CV upload form)
export async function POST(request) {
  try {
    await dbConnect();

    const formData = await request.formData();

    // Honeypot spam protection - reject if these fields are filled
    const honeypot = formData.get("_honeypot");
    const honeypotWebsite = formData.get("_website");

    if (honeypot || honeypotWebsite) {
      // Silent rejection for bots - looks like success to them
      console.log("Spam submission detected and blocked");
      return NextResponse.json({
        success: true,
        message: "Application submitted successfully",
      });
    }

    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const university = formData.get("university");
    const degree = formData.get("degree");
    const cvFile = formData.get("cv");

    if (!cvFile) {
      return NextResponse.json(
        { success: false, message: "CV file is required" },
        { status: 400 },
      );
    }

    // Server-side validation for file size (3MB)
    if (cvFile.size > 3 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "File size exceeds 3MB limit" },
        { status: 400 },
      );
    }

    // Convert file to buffer for Cloudinary stream upload
    const bytes = await cvFile.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename for public_id
    const sanitizedName = fullName.replace(/[^a-zA-Z0-9]/g, "_");

    // Upload to Cloudinary using stream (more reliable for binary files like PDFs)
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "btrp-cvs",
          resource_type: "raw",
          access_mode: "public",
          public_id: `cv_${Date.now()}_${sanitizedName}.pdf`,
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );

      // Import Readable from stream module and pipe buffer to upload stream
      const { Readable } = require("stream");
      const readableStream = new Readable();
      readableStream.push(buffer);
      readableStream.push(null); // Signal end of stream
      readableStream.pipe(uploadStream);
    });

    // Create application in MongoDB
    const application = await Application.create({
      fullName,
      email,
      phone,
      university,
      degree,
      cvUrl: uploadResult.secure_url,
      cvPublicId: uploadResult.public_id,
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
      data: application,
    });
  } catch (error) {
    console.error("Application submission error:", error);

    // Check for duplicate email error
    if (error.code === 11000 || error.message.includes("duplicate key")) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This email address has already been used to submit an application. Each email can only be used once.",
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
