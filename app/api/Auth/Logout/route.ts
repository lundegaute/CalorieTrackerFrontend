import { NextResponse, NextRequest } from "next/server";
import { API_ENDPOINTS } from "@/lib/constants";



export async function POST() {
    try {
        await fetch(API_ENDPOINTS.LOGOUT, {method: "POST"});
    } catch (error) {
        console.error(`API logout failed`, error);
    }
    const response = NextResponse.json({message: "Logout Successful"});
    response.cookies.delete("token");
    return response;
}