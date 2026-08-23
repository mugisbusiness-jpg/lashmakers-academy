import { NextResponse } from "next/server";
import { getCurrentMember, getMemberSession, setMemberSession } from "@/lib/session";
import { getStripe, planPriceEnv } from "@/lib/stripe";
import { demoMode } from "@/lib/db";
import { updateMemberPlan } from "@/lib/data";
import type { Plan } from "@/lib/types";

export const runtime="nodejs";

export async function POST(req:Request){
  const member=await getCurrentMember();
  if(!member) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {plan}=await req.json();
  if(!["essential","pro","elite"].includes(plan)) return NextResponse.json({error:"Invalid membership."},{status:400});
  const selected=plan as Plan;

  // Vercel preview/demo mode: simulate a successful subscription so the full UX can be tested
  // without creating a Stripe account first. Persist the selected demo plan in the signed session cookie
  // so it survives requests that land on different serverless instances.
  if(demoMode){
    await updateMemberPlan(member.id, selected);
    const session=await getMemberSession();
    await setMemberSession(member.id, session?.codeId || "demo", selected);
    return NextResponse.json({url:`/academy/membership?demo_upgraded=${selected}`});
  }

  const stripe=await getStripe();
  const price=planPriceEnv[selected];
  if(!stripe || !price) return NextResponse.json({error:"Stripe or the selected Stripe Price ID is not configured yet."},{status:503});

  const base=new URL(req.url).origin;
  const session=await stripe.checkout.sessions.create({
    mode:"subscription",
    customer_email: member.email.includes("@placeholder.local") ? undefined : member.email,
    line_items:[{price,quantity:1}],
    success_url:`${base}/academy/membership?success=1`,
    cancel_url:`${base}/academy/membership?canceled=1`,
    metadata:{memberId:member.id,plan:selected},
    subscription_data:{metadata:{memberId:member.id,plan:selected}},
  });
  return NextResponse.json({url:session.url});
}
