"use client";
import { useState } from "react";
export function AdminCourseForm(){
 const [msg,setMsg]=useState("");
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setMsg("");
  const fd=new FormData(e.currentTarget); const body=Object.fromEntries(fd.entries());
  const r=await fetch("/api/admin/courses",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
  const d=await r.json(); if(!r.ok)return setMsg(d.error||"Error");
  setMsg(`Created ${d.course.title}`); e.currentTarget.reset(); window.location.reload();
 }
 return <form className="form" onSubmit={submit}>
  <label>Course title<input className="input" name="title" required/></label>
  <label>Slug<input className="input" name="slug" placeholder="retention-masterclass" required/></label>
  <label>Summary<input className="input" name="summary" required/></label>
  <label>Description<textarea className="input" name="description" rows={4} required/></label>
  <div className="twoCol">
   <label>Required plan<select className="input" name="requiredPlan" defaultValue="essential"><option>essential</option><option>pro</option><option>elite</option></select></label>
   <label>Duration (minutes)<input className="input" name="durationMinutes" type="number" defaultValue="30" min="1"/></label>
  </div>
  {msg&&<div className="success">{msg}</div>}
  <button className="btn">Create course</button>
 </form>
}
