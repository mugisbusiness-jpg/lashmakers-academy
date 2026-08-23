"use client";
import { useState } from "react";

export function IntegrationSettings({livekitReady,stripeReady}:{livekitReady:boolean;stripeReady:boolean}){
 const [msg,setMsg]=useState("");
 async function save(name:"livekit"|"stripe",form:HTMLFormElement){
  setMsg(""); const fd=new FormData(form); const values=Object.fromEntries(fd.entries());
  const r=await fetch("/api/admin/integrations",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name,values})});
  const d=await r.json(); setMsg(r.ok?"Saved securely.":d.error||"Error");
 }
 return <div className="twoCol">
   <form className="card form" onSubmit={e=>{e.preventDefault();save("livekit",e.currentTarget)}}>
    <div><div className="eyebrow">Self-hosted video</div><h2 style={{margin:"8px 0"}}>LiveKit</h2><span className="badge">{livekitReady?"connected":"not configured"}</span></div>
    <label>WebSocket URL<input className="input" name="url" placeholder="wss://live.example.com"/></label>
    <label>API key<input className="input" name="apiKey"/></label>
    <label>API secret<input className="input" name="apiSecret" type="password"/></label>
    <button className="btn">Save LiveKit keys</button>
   </form>
   <form className="card form" onSubmit={e=>{e.preventDefault();save("stripe",e.currentTarget)}}>
    <div><div className="eyebrow">Recurring billing</div><h2 style={{margin:"8px 0"}}>Stripe</h2><span className="badge">{stripeReady?"connected":"not configured"}</span></div>
    <label>Secret key<input className="input" name="secretKey" type="password" placeholder="sk_..."/></label>
    <p className="muted" style={{fontSize:12}}>Price IDs and webhook secret remain environment variables. Secrets saved here are AES-256-GCM encrypted before database storage.</p>
    <button className="btn">Save Stripe key</button>
   </form>
   {msg&&<div className="success">{msg}</div>}
 </div>
}
