import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connect } from "@/dbConfig/dbConfig";

connect();

export async function GET(request: NextRequest) {
  try {
    // Get user ID from token
    const userId = getDataFromToken(request);
    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized: Token missing or invalid" },
        { status: 401 }
      );
    }

    // Fetch user
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // Return user data
    return NextResponse.json(
      {
        message: "User fetched successfully",
        user,
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("Error in /api/users/me:", error);
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}
