"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Mic, MicOff, MonitorUp, Send, Users } from "lucide-react";

export function DemoLiveRoom({ host = false, mode = "classroom" }: { host?: boolean; mode?: "classroom" | "broadcast" }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([
    "Welcome to the LiveKit test room.",
    host ? "You are viewing the instructor controls." : "This is a browser-only preview; no media leaves your device.",
  ]);
  const canPublish = host || mode === "classroom";

  useEffect(() => () => stream?.getTracks().forEach((track) => track.stop()), [stream]);

  async function ensureStream() {
    if (stream) return stream;
    const created = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    created.getVideoTracks().forEach((track) => (track.enabled = false));
    created.getAudioTracks().forEach((track) => (track.enabled = false));
    setStream(created);
    if (videoRef.current) videoRef.current.srcObject = created;
    return created;
  }

  async function toggleCamera() {
    if (!canPublish) return;
    try {
      const s = await ensureStream();
      const next = !cameraOn;
      s.getVideoTracks().forEach((track) => (track.enabled = next));
      setCameraOn(next);
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch {
      setMessages((m) => [...m, "Camera permission was not granted in this browser."]);
    }
  }

  async function toggleMic() {
    if (!canPublish) return;
    try {
      const s = await ensureStream();
      const next = !micOn;
      s.getAudioTracks().forEach((track) => (track.enabled = next));
      setMicOn(next);
    } catch {
      setMessages((m) => [...m, "Microphone permission was not granted in this browser."]);
    }
  }

  function send() {
    const trimmed = message.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, `${host ? "Instructor" : "You"}: ${trimmed}`]);
    setMessage("");
  }

  return (
    <div className="demoLive">
      <div className="demoLiveStage">
        <div className="demoLiveTop">
          <span className="demoLiveBadge">DEMO LIVE</span>
          <span><Users size={14}/> {host ? 48 : 47} watching</span>
        </div>
        <video ref={videoRef} autoPlay muted playsInline className={cameraOn ? "demoVideo on" : "demoVideo"} />
        {!cameraOn && (
          <div className="demoLivePlaceholder">
            <div className="demoAvatar">{host ? "A" : "LM"}</div>
            <strong>{host ? "Instructor preview" : mode === "broadcast" ? "Broadcast preview" : "Classroom preview"}</strong>
            <span>{canPublish ? "Turn on your camera to test the room UI." : "Students watch the instructor in broadcast mode."}</span>
          </div>
        )}
        <div className="demoControls">
          <button className="roundControl" onClick={toggleMic} disabled={!canPublish} title="Microphone">
            {micOn ? <Mic size={19}/> : <MicOff size={19}/>}<span>Mic</span>
          </button>
          <button className="roundControl" onClick={toggleCamera} disabled={!canPublish} title="Camera">
            {cameraOn ? <Camera size={19}/> : <CameraOff size={19}/>}<span>Camera</span>
          </button>
          <button className="roundControl" disabled title="Screen sharing activates with LiveKit">
            <MonitorUp size={19}/><span>Share</span>
          </button>
        </div>
      </div>
      <aside className="demoChat">
        <div>
          <div className="eyebrow">Live chat</div>
          <h3 style={{marginTop:8}}>Class conversation</h3>
        </div>
        <div className="demoMessages">
          {messages.map((m, i) => <div className="demoMessage" key={`${m}-${i}`}>{m}</div>)}
        </div>
        <div className="demoComposer">
          <input className="input" value={message} onChange={(e)=>setMessage(e.target.value)} onKeyDown={(e)=>{if(e.key==="Enter") send();}} placeholder="Write a message…" />
          <button className="btn small" onClick={send} aria-label="Send"><Send size={16}/></button>
        </div>
      </aside>
    </div>
  );
}
