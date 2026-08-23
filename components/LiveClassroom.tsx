"use client";

import { useEffect, useState } from "react";
import { LiveKitRoom, VideoConference, RoomAudioRenderer } from "@livekit/components-react";
import { Loader2, ServerOff } from "lucide-react";
import { DemoLiveRoom } from "./DemoLiveRoom";

export function LiveClassroom({ sessionId }: { sessionId: string }) {
  const [token, setToken] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [mode, setMode] = useState<"classroom"|"broadcast">("classroom");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/live/token", {
      method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify({sessionId}),
    })
      .then(async r => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Unable to connect.");
        if(data.demo){ setDemo(true); setMode(data.mode || "classroom"); return; }
        setToken(data.token); setUrl(data.url); setMode(data.mode || "classroom");
      })
      .catch(e => setError(e.message));
  }, [sessionId]);

  if (demo) return <DemoLiveRoom mode={mode}/>;

  if (error) return (
    <div className="card" style={{textAlign:"center",padding:42}}>
      <ServerOff size={34} style={{opacity:.55}}/>
      <h2 style={{marginTop:14}}>Live server is not connected</h2>
      <p className="muted">{error}</p>
      <p className="muted" style={{fontSize:12}}>Admin → Settings → LiveKit to connect your self-hosted server.</p>
    </div>
  );

  if (!token || !url) return <div className="card"><Loader2 size={18}/> Preparing private classroom…</div>;

  return (
    <div className="liveRoomShell" data-lk-theme="default">
      <LiveKitRoom token={token} serverUrl={url} connect audio video={mode === "classroom"}>
        <VideoConference />
        <RoomAudioRenderer />
      </LiveKitRoom>
    </div>
  );
}
