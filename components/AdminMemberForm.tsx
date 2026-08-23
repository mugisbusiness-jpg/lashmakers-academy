
"use client";
import { useState } from "react";
export function AdminMemberForm(){
 const [msg,setMsg]=useState("");
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const fd=new FormData(e.currentTarget);const body=Object.fromEntries(fd.entries());
  const r=await fetch("/api/admin/members",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
  const d=await r.json(); if(!r.ok)return setMsg(d.error||"Error");
  setMsg(`Added ${d.member.name}`); e.currentTarget.reset(); window.location.reload();
 }
 return <form className="form" onSubmit={submit}>
  <label>Name<input className="input" name="name" required/></label>
  <label>Email<input className="input" type="email" name="email" required/></label>
  <label>Plan<select className="input" name="plan" defaultValue="guest"><option>guest</option><option>essential</option><option>pro</option><option>elite</option></select></label>
  {msg&&<div className="success">{msg}</div>}<button className="btn">Add member</button>
 </form>
}
