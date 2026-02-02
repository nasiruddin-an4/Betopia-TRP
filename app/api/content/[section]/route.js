import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";

// Helper to verify admin
async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");

  if (!token) return false;

  try {
    jwt.verify(token.value, process.env.JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

// GET specific section
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { section } = await params;

    let content = await Content.findOne({ section });

    // If not found, create with defaults
    if (!content) {
      const defaults = Content.getDefaults();
      if (defaults[section]) {
        content = await Content.create({
          section,
          data: defaults[section],
        });
      } else {
        return NextResponse.json(
          {
            success: false,
            error: "Section not found",
          },
          { status: 404 },
        );
      }
    }

    return NextResponse.json({
      success: true,
      data: content.data,
      section: content.section,
      updatedAt: content.updatedAt,
    });
  } catch (error) {
    console.error("Content GET error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}

// PUT update section (admin only)
export async function PUT(request, { params }) {
  try {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 },
      );
    }

    await connectDB();
    const { section } = await params;
    const body = await request.json();

    const content = await Content.findOneAndUpdate(
      { section },
      { data: body.data, updatedAt: new Date() },
      { new: true, upsert: true },
    );

    return NextResponse.json({
      success: true,
      data: content.data,
      message: "Content updated successfully",
    });
  } catch (error) {
    console.error("Content PUT error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}

// DELETE section (admin only) - resets to default
export async function DELETE(request, { params }) {
  try {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 },
      );
    }

    await connectDB();
    const { section } = await params;
    const defaults = Content.getDefaults();

    if (!defaults[section]) {
      return NextResponse.json(
        {
          success: false,
          error: "Section not found",
        },
        { status: 404 },
      );
    }

    // Reset to default
    const content = await Content.findOneAndUpdate(
      { section },
      { data: defaults[section], updatedAt: new Date() },
      { new: true, upsert: true },
    );

    return NextResponse.json({
      success: true,
      data: content.data,
      message: "Content reset to default",
    });
  } catch (error) {
    console.error("Content DELETE error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}
