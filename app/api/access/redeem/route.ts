import { NextResponse } from "next/server";
import { redeemCode } from "@/lib/data";
import { setMemberSession } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const { code } = await req.json();
    if (!code || typeof code !== "string") return NextResponse.json({error:"Enter an access code."},{status:400});
    const result = await redeemCode(code);
    if (!result) return NextResponse.json({error:"Code is invalid, expired or has reached its use limit."},{status:401});
    await setMemberSession(result.member.id, result.code.id, result.member.plan);
    return NextResponse.json({ok:true});
  } catch (e) {
    console.error(e);
    return NextResponse.json({error:"Unable to validate that code."},{status:500});
  }
}
