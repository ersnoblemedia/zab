import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

const handler = NextAuth(authOptions);

export async function GET(req: NextRequest, ctx: any) {
  try {
    return await handler(req, ctx);
  } catch (error: any) {
    if (req.nextUrl.pathname.endsWith("/session")) {
      return NextResponse.json(null, { status: 200 });
    }
    return NextResponse.json({ error: error?.message || "Auth error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest, ctx: any) {
  try {
    return await handler(req, ctx);
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Auth error" }, { status: 500 });
  }
}
