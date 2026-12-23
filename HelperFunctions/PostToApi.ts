import { NextRequest, NextResponse } from "next/server";
import { Fail } from "@/HelperFunctions/ApiResponseFail";

export async function PostToApi (req: NextRequest, url: string) {
    const token = req.cookies.get("token")?.value;
    if ( !token ) return Fail(401, "Your are not logged in", "Unathorized");

    try {
        const body = await req.json();
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(body)
        })

        if (res.status === 401) return Fail(401, "Session expired", "Unauthorized");
        if (res.status === 403) return Fail(403, "You do not have access", "Forbidden");

        const apiResponse = await res.json();
        return NextResponse.json(apiResponse, {status: apiResponse.statusCode ?? res.status});
    } catch (error) {
        console.error(`POST ${url} failed`, error);
        return Fail(500, "Could not reach server", "Server erroro");
    }

} 
