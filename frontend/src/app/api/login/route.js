import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { message: data.message || "Login failed" },
        { status: res.status }
      );
    }

    const response = NextResponse.json({
      user: data,
    });
    console.log(response , "response")

    response.cookies.set("accessToken", data.accessToken, {
      httpOnly: true,
      path: "/",
    });

    response.cookies.set("refreshToken", data.refreshToken, {
      httpOnly: true,
      path: "/",
    });

    response.cookies.set("username" , data.username ,{
      httpOnly:false,
      path:"/"
    })

    

    return response;
    
  } catch (err) {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}