"use client";
import { useState } from "react";
export function AdminLogin({demo=false}:{demo?:boolean}){
  const [password,setPassword]=useState(""); const [error,setError]=useState("");
  async function submit(e:React.FormEvent){
    e.preventDefault();setError("");
    const r=await fetch("/api/admin/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({password})});
    const d=await r.json(); if(!r.ok)return setError(d.error||"Login failed");
    window.location.href="/admin";
  }
  return <main className="gateWrap"><section className="gate">
    <div className="eyebrow">Admin console</div><h1 style={{marginTop:12}}>Control the academy.</h1>
    <p className="muted">Courses, live rooms, members, invite codes and integrations.</p>
    <form className="form" onSubmit={submit}>
      <label>Admin password<input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>
      {error&&<div className="error">{error}</div>}
      <button className="btn">Sign in</button>
    </form>
    {demo&&<p className="muted" style={{fontSize:12,marginTop:16}}>Demo password: <strong style={{color:"white"}}>admin2026</strong></p>}
  </section></main>
}
