import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { demoMode, getDb } from "@/lib/db";
import { getStripe } from "@/lib/stripe";

export const runtime="nodejs";

export async function POST(req:Request){
  const stripe=await getStripe();
  const webhookSecret=process.env.STRIPE_WEBHOOK_SECRET;
  if(!stripe || !webhookSecret) return NextResponse.json({error:"Stripe webhook not configured."},{status:503});

  const signature=(await headers()).get("stripe-signature");
  if(!signature) return NextResponse.json({error:"Missing signature"},{status:400});
  let event;
  try{
    const body=await req.text();
    event=stripe.webhooks.constructEvent(body,signature,webhookSecret);
  }catch(e:any){
    return NextResponse.json({error:`Webhook signature failed: ${e.message}`},{status:400});
  }

  if(!demoMode){
    const db=getDb()!;
    if(event.type==="checkout.session.completed"){
      const session=event.data.object as any;
      const memberId=session.metadata?.memberId;
      const plan=session.metadata?.plan;
      if(memberId && plan){
        const checkoutEmail = session.customer_details?.email || session.customer_email || null;
        await db.from("members").update({
          plan, subscription_status:"active",
          ...(checkoutEmail?{email:String(checkoutEmail).toLowerCase()}:{ }),
          stripe_customer_id: typeof session.customer==="string"?session.customer:null,
          stripe_subscription_id: typeof session.subscription==="string"?session.subscription:null,
        }).eq("id",memberId);
      }
    }
    if(event.type==="customer.subscription.deleted" || event.type==="customer.subscription.updated"){
      const sub=event.data.object as any;
      const memberId=sub.metadata?.memberId;
      const plan=sub.metadata?.plan;
      if(memberId){
        const status = sub.status === "active" || sub.status === "trialing" ? sub.status :
          sub.status === "past_due" ? "past_due" : "canceled";
        await db.from("members").update({subscription_status:status, ...(plan?{plan}:{})}).eq("id",memberId);
      }
    }
  }
  return NextResponse.json({received:true});
}
