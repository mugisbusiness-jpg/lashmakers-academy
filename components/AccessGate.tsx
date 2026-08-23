"use client";

import { useState } from "react";
import { ArrowRight, KeyRound, Loader2 } from "lucide-react";
import Link from "next/link";

export function AccessGate({demo=false}:{demo?:boolean}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/access/redeem", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error || "That access code is not valid.");
    window.location.href = "/academy";
  }

  return (
    <main className="gateWrap">
      <section className="gate">
        <div className="gateMark"><KeyRound size={23} /></div>
        <div className="eyebrow">Private learning space</div>
        <h1 style={{ marginTop: 12 }}>Master the craft.<br />Own the result.</h1>
        <p className="muted">
          Courses, private masterclasses and live education for approved Lashmakers Academy members.
        </p>
        <form className="form" onSubmit={submit} style={{ marginTop: 28 }}>
          <label>
            Invitation / access code
            <input
              className="input codeInput"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="LM-••••-••••"
              autoComplete="one-time-code"
              required
            />
          </label>
          {error && <div className="error">{error}</div>}
          <button className="btn" disabled={loading}>
            {loading ? <Loader2 size={18} className="spin" /> : <>Enter Academy <ArrowRight size={18} /></>}
          </button>
        </form>
        {demo && <p className="muted" style={{ fontSize: 12, marginTop: 18, marginBottom: 0 }}>
          Vercel demo: use <strong style={{ color: "white" }}>DEMO2026</strong> · <Link href="/deploy-check" style={{color:"var(--accent)"}}>deployment check</Link>
        </p>}
      </section>
    </main>
  );
}
