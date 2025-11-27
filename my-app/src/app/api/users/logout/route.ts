import { NextResponse } from "next/server";

export async function GET(){
    try {
        const response = NextResponse.json(
            { message: "Logout successful" },
            { status: 200 }
        );
        response.cookies.set("token", "", { httpOnly: true, expires: new Date(0) });
        return response;
        
    } catch (error:any) {
        console.log("Logout failed", error.message);
        return NextResponse.json({message:"Logout failed. Please try again."},{status:500});
    }
}