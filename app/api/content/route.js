import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";

// GET all content or specific section
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const section = searchParams.get("section");

    if (section) {
      // Get specific section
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
    }

    // Get all content
    let allContent = await Content.find({});

    // If no content exists, seed with defaults
    if (allContent.length === 0) {
      const defaults = Content.getDefaults();
      const contentDocs = Object.entries(defaults).map(([section, data]) => ({
        section,
        data,
      }));
      allContent = await Content.insertMany(contentDocs);
    }

    // Convert to object format
    const contentObj = {};
    allContent.forEach((item) => {
      contentObj[item.section] = item.data;
    });

    return NextResponse.json({
      success: true,
      data: contentObj,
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
