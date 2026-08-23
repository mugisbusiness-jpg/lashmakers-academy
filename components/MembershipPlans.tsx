"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import type { Plan } from "@/lib/types";

const plans: {id: Plan; name:string; price:number; featured?:boolean; perks:string[]}[] = [
  {id:"essential",name:"Essential",price:19,perks:["Core course library","Recorded classes","Member-only resources"]},
  {id:"pro",name:"Pro",price:49,featured:true,perks:["Everything in Essential","Weekly live classes","Live Q&A","Pro course library"]},
  {id:"elite",name:"Elite",price:99,perks:["Everything in Pro","Elite masterclasses","Priority Q&A","Small-group sessions"]},
];

export function MembershipPlans({current}:{current:Plan}) {
  const [loading,setLoading]=useState<string|null>(null);
  const [error,setError]=useState("");

  async function checkout(plan: Plan) {
    setLoading(plan); setError("");
    const res = await fetch("/api/stripe/checkout",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({plan})});
    const data = await res.json();
    setLoading(null);
    if(!res.ok) return setError(data.error || "Checkout is not configured.");
    window.location.href=data.url;
  }

  return <>
    {error && <div className="card error" style={{marginBottom:16}}>{error}</div>}
    <div className="planGrid">
      {plans.map(p=>(
        <div className={`card plan ${p.featured?"featured":""}`} key={p.id}>
          <div className="eyebrow">{p.featured?"Most popular":"Membership"}</div>
          <h2 style={{marginTop:10}}>{p.name}</h2>
          <div className="planPrice">${p.price}<span className="muted" style={{fontSize:14,fontWeight:400}}>/mo</span></div>
          <ul>{p.perks.map(x=><li key={x}>{x}</li>)}</ul>
          <button className={p.featured?"btn":"btn secondary"} style={{width:"100%"}} disabled={loading===p.id || current===p.id} onClick={()=>checkout(p.id)}>
            {loading===p.id?<Loader2 size={16}/>: current===p.id?<><Check size={16}/> Current plan</>:`Choose ${p.name}`}
          </button>
        </div>
      ))}
    </div>
  </>
}
