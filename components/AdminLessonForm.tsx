
"use client";
import { useState } from "react";
import type { Course } from "@/lib/types";

export function AdminLessonForm({courses}:{courses:Course[]}) {
  const [msg,setMsg]=useState("");
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();setMsg("");
    const fd=new FormData(e.currentTarget);
    const body=Object.fromEntries(fd.entries());
    const r=await fetch("/api/admin/lessons",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
    const d=await r.json();
    if(!r.ok)return setMsg(d.error||"Error");
    setMsg(`Added lesson: ${d.lesson.title}`);
    e.currentTarget.reset();
    window.location.reload();
  }
  return <form className="form" onSubmit={submit}>
    <label>Course<select className="input" name="courseId" required>{courses.map(c=><option value={c.id} key={c.id}>{c.title}</option>)}</select></label>
    <label>Lesson title<input className="input" name="title" required/></label>
    <label>Description<textarea className="input" name="description" rows={3}/></label>
    <div className="twoCol">
      <label>Position<input className="input" type="number" name="position" min="1" defaultValue="1"/></label>
      <label>Duration (minutes)<input className="input" type="number" name="durationMinutes" min="1" defaultValue="5"/></label>
    </div>
    <label>Video streaming URL<input className="input" name="videoUrl" placeholder="https://video.example.com/course/lesson.mp4"/></label>
    <label style={{display:"flex",gridTemplateColumns:"20px 1fr",alignItems:"center"}}><input type="checkbox" name="preview"/> Free preview lesson</label>
    {msg&&<div className="success">{msg}</div>}
    <button className="btn">Add lesson</button>
  </form>
}
