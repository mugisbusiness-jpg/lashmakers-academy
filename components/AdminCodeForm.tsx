"use client";
import { useState } from "react";
export function AdminCodeForm(){
 const [msg,setMsg]=useState("");
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault(); const fd=new FormData(e.currentTarget); const body=Object.fromEntries(fd.entries());
  const r=await fetch("/api/admin/codes",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
  const d=await r.json(); if(!r.ok)return setMsg(d.error||"Error");
  setMsg(`Created: ${d.code.code}`); window.location.reload();
 }
 return <form className="form" onSubmit={submit}>
  <label>Label<input className="input" name="label" placeholder="VIP client / launch invite" required/></label>
  <div className="twoCol">
    <label>Access level<select className="input" name="plan" defaultValue="pro"><option>guest</option><option>essential</option><option>pro</option><option>elite</option></select></label>
    <label>Maximum uses<input className="input" type="number" name="maxUses" defaultValue="1" min="1"/></label>
  </div>
  <label>Expires at (optional)<input className="input" type="datetime-local" name="expiresAt"/></label>
  {msg&&<div className="success">{msg}</div>}<button className="btn">Generate secure code</button>
 </form>
}
