"use client";

import { useState } from "react";
import type { Lesson } from "@/lib/types";
import { CheckCircle2, Play, VideoOff } from "lucide-react";

export function LessonPlayer({ lessons }: { lessons: Lesson[] }) {
  const [active, setActive] = useState(lessons[0]);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  if (!active) return <div className="card">No lessons have been added yet.</div>;

  async function complete(lessonId: string) {
    const value = !completed[lessonId];
    setCompleted((p) => ({...p, [lessonId]: value}));
    await fetch("/api/progress", {
      method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify({lessonId, completed:value})
    });
  }

  return (
    <div className="twoCol" style={{alignItems:"start"}}>
      <div>
        <div className="videoStage">
          {active.video_url ? (
            <video src={active.video_url} controls playsInline />
          ) : (
            <div style={{textAlign:"center", padding:30}}>
              <VideoOff size={34} style={{opacity:.55}}/>
              <div style={{marginTop:12}}>Video source not connected yet</div>
              <div className="muted" style={{fontSize:12, marginTop:6}}>Add the lesson video URL in your database/admin workflow.</div>
            </div>
          )}
        </div>
        <h2 style={{marginTop:22, marginBottom:8}}>{active.title}</h2>
        <p className="muted">{active.description}</p>
        <button className="btn secondary" onClick={() => complete(active.id)}>
          <CheckCircle2 size={16}/> {completed[active.id] ? "Completed" : "Mark complete"}
        </button>
      </div>
      <div className="card">
        <div className="eyebrow">Lessons</div>
        <div style={{marginTop:12}}>
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => setActive(lesson)}
              style={{width:"100%",background:"transparent",border:0,color:"inherit",textAlign:"left"}}
            >
              <div className="lesson">
                <span className="lessonNum">{completed[lesson.id] ? <CheckCircle2 size={16}/> : lesson.position}</span>
                <span><strong>{lesson.title}</strong><span className="muted" style={{display:"block",fontSize:11,marginTop:4}}>{lesson.duration_minutes} min</span></span>
                <Play size={15} style={{opacity:.6}}/>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
