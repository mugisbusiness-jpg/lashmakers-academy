
import { notFound } from "next/navigation";
import { getLiveSessionById } from "@/lib/data";
import { AdminLiveClassroom } from "@/components/AdminLiveClassroom";
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {id}=await params; const session=await getLiveSessionById(id); if(!session)notFound();
 return <><div className="eyebrow">Instructor host room</div><h1 style={{marginTop:10,fontSize:"clamp(32px,4vw,52px)"}}>{session.title}</h1><p className="muted">{session.mode} · {new Date(session.starts_at).toLocaleString()}</p><AdminLiveClassroom sessionId={id}/></>
}
