import { notFound } from "next/navigation";
import Link from "next/link";
import { getLiveSessionById, planAllows } from "@/lib/data";
import { requireMember } from "@/lib/session";
import { LiveClassroom } from "@/components/LiveClassroom";

export default async function LiveRoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [member, session] = await Promise.all([requireMember(), getLiveSessionById(id)]);
  if (!session) notFound();

  if (!planAllows(member.plan, session.required_plan)) {
    return <div className="card"><h2>Membership upgrade required</h2><Link className="btn" href="/academy/membership">Upgrade</Link></div>;
  }

  return (
    <>
      <div className="eyebrow">Private live room</div>
      <h1 style={{fontSize:"clamp(32px,4vw,52px)",marginTop:10}}>{session.title}</h1>
      <p className="muted">{session.instructor} · {new Date(session.starts_at).toLocaleString()}</p>
      <LiveClassroom sessionId={session.id}/>
    </>
  );
}
