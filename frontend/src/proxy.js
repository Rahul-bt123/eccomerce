import { NextResponse } from "next/server";

export function proxy (request){
   const accessToken = request.cookies.get("accessToken")?.value;
   const username = request.cookies.get("username");
    console.log('AccessToken:', accessToken);
    const isLoginPage = request.nextUrl.pathname === "/login" 
    if (accessToken && isLoginPage) {
        return NextResponse.redirect(new URL('/', request.url))
    } 
    if (!accessToken && !isLoginPage) {
        return NextResponse.redirect(new URL('/login', request.url))
    } 
    if (!username && request.nextUrl.pathname.startsWith("/cart")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

}

export const config = {
  matcher: ['/((?!_next|api|static).*)' , "/cart"],  
};