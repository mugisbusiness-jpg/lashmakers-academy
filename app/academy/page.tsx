import Link from "next/link";
import { Radio, Sparkles, Users, ArrowRight } from "lucide-react";
import { requireMember } from "@/lib/session";
import { getCourses, getLiveSessions, planAllows } from "@/lib/data";
import { CourseCard } from "@/components/CourseCard";

export default async function AcademyHome() {
  const member = await requireMember();
  const [courses, live] = await Promise.all([getCourses(), getLiveSessions()]);
  const nextLive = live.find((s) => planAllows(member.plan, s.required_plan));

  return (
    <>
      <div className="topbar">
        <div>
          <div className="eyebrow">Member dashboard</div>
          <div style={{ fontSize:13, color:"var(--muted)", marginTop:6 }}>Welcome back, {member.name}</div>
        </div>
        <span className="pill"><Sparkles size={13}/>{member.plan.toUpperCase()}</span>
      </div>

      <section className="grid">
        <div className="card hero">
          <div className="eyebrow">Lashmakers Academy</div>
          <h1 style={{ maxWidth:650, marginTop:10 }}>Learn better.<br/>Work sharper.</h1>
          <p className="muted" style={{ maxWidth:560, marginBottom:22 }}>
            Your private library of focused courses, live sessions and professional education.
          </p>
          <div><Link className="btn" href="/academy/courses">Explore courses <ArrowRight size={17}/></Link></div>
        </div>
        <div className="card stat">
          <span className="muted">Available courses</span>
          <strong>{courses.filter(c => planAllows(member.plan, c.required_plan)).length}</strong>
          <span className="pill"><Users size={13}/> Private access</span>
        </div>
        <div className="card stat">
          <span className="muted">Membership</span>
          <strong style={{ textTransform:"capitalize" }}>{member.plan}</strong>
          <span className="muted" style={{fontSize:12}}>Status: {member.subscription_status}</span>
        </div>
      </section>

      {nextLive && (
        <>
          <div className="sectionHead"><div><div className="eyebrow">Upcoming</div><h2 style={{margin:"6px 0 0"}}>Next live class</h2></div></div>
          <div className="card liveBanner">
            <span className="liveDot"/>
            <div style={{flex:1}}>
              <strong>{nextLive.title}</strong>
              <div className="muted" style={{fontSize:12, marginTop:4}}>
                {new Date(nextLive.starts_at).toLocaleString()} · {nextLive.instructor}
              </div>
            </div>
            <Link className="btn small" href={`/academy/live/${nextLive.id}`}><Radio size={15}/> View</Link>
          </div>
        </>
      )}

      <div className="sectionHead">
        <div><div className="eyebrow">Continue learning</div><h2 style={{margin:"6px 0 0"}}>Featured courses</h2></div>
        <Link href="/academy/courses" className="muted" style={{fontSize:13}}>View all →</Link>
      </div>
      <div className="courseGrid">
        {courses.slice(0,3).map((course) => <CourseCard key={course.id} course={course} plan={member.plan}/>)}
      </div>
    </>
  );
}
