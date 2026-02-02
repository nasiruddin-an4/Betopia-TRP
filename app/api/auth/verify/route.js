import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    if (!token) {
      return NextResponse.json(
        { success: false, authenticated: false },
        { status: 401 },
      );
    }

    const decoded = jwt.verify(token.value, process.env.JWT_SECRET);

    return NextResponse.json({
      success: true,
      authenticated: true,
      user: { email: decoded.email, role: decoded.role },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, authenticated: false, message: "Invalid token" },
      { status: 401 },
    );
  }
}
