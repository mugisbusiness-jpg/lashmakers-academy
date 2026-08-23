"use client";
import { useEffect,useState } from "react";
import { LiveKitRoom,VideoConference,RoomAudioRenderer } from "@livekit/components-react";
import { DemoLiveRoom } from "./DemoLiveRoom";
export function AdminLiveClassroom({sessionId}:{sessionId:string}){
 const [token,setToken]=useState("");const [url,setUrl]=useState("");const [error,setError]=useState("");
 const [demo,setDemo]=useState(false); const [mode,setMode]=useState<"classroom"|"broadcast">("classroom");
 useEffect(()=>{fetch("/api/admin/live/token",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({sessionId})})
 .then(async r=>{const d=await r.json();if(!r.ok)throw new Error(d.error||"Connection failed");if(d.demo){setDemo(true);setMode(d.mode||"classroom");return;}setToken(d.token);setUrl(d.url);setMode(d.mode||"classroom")})
 .catch(e=>setError(e.message))},[sessionId]);
 if(demo)return <DemoLiveRoom host mode={mode}/>;
 if(error)return <div className="card error">{error}</div>;
 if(!token||!url)return <div className="card">Preparing host room…</div>;
 return <div className="liveRoomShell" data-lk-theme="default"><LiveKitRoom token={token} serverUrl={url} connect audio video><VideoConference/><RoomAudioRenderer/></LiveKitRoom></div>
}
