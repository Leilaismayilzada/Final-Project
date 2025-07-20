// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";
// import { cookies } from "next/headers";

// const protectedRoutes = ["/admin"];

// export async function middleware(req: NextRequest) {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;
//     const { pathname } = req.nextUrl;

//     if (protectedRoutes.includes(pathname) && !token) {
//         const absoluteURL = new URL("/login", req.nextUrl.origin);
//         return NextResponse.redirect(absoluteURL);
//     }

//     return NextResponse.next();
// }
