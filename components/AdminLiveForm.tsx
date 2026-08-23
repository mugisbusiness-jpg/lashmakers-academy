"use client";
import { useState } from "react";
export function AdminLiveForm(){
 const [msg,setMsg]=useState("");
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault(); const fd=new FormData(e.currentTarget); const body=Object.fromEntries(fd.entries());
  const r=await fetch("/api/admin/live",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
  const d=await r.json(); if(!r.ok)return setMsg(d.error||"Error");
  setMsg("Live class scheduled."); e.currentTarget.reset(); window.location.reload();
 }
 return <form className="form" onSubmit={submit}>
  <label>Class title<input className="input" name="title" required/></label>
  <label>Description<textarea className="input" name="description" rows={3}/></label>
  <div className="twoCol"><label>Date & time<input className="input" type="datetime-local" name="startsAt" required/></label><label>Duration<input className="input" type="number" name="durationMinutes" defaultValue="60"/></label></div>
  <div className="twoCol"><label>Instructor<input className="input" name="instructor" defaultValue="Ashley"/></label><label>Required plan<select className="input" name="requiredPlan" defaultValue="pro"><option>essential</option><option>pro</option><option>elite</option></select></label></div>
  <label>Live mode<select className="input" name="mode" defaultValue="classroom"><option value="classroom">Classroom — students can use camera/mic</option><option value="broadcast">Broadcast — students watch only</option></select></label>
  {msg&&<div className="success">{msg}</div>}<button className="btn">Schedule live class</button>
 </form>
}
