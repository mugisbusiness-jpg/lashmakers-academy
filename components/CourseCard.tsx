import Link from "next/link";
import { ArrowUpRight, Clock3, LockKeyhole } from "lucide-react";
import type { Course, Plan } from "@/lib/types";
import { planAllows } from "@/lib/data";

export function CourseCard({ course, plan }: { course: Course; plan: Plan }) {
  const allowed = planAllows(plan, course.required_plan);
  return (
    <article className="card courseCard">
      <div>
        <div className="courseVisual" />
        <div style={{ display:"flex", justifyContent:"space-between", gap:12 }}>
          <span className="pill"><Clock3 size={13} /> {course.duration_minutes} min</span>
          <span className="badge">{course.required_plan}</span>
        </div>
        <h3 style={{ fontSize: 22, margin: "17px 0 8px" }}>{course.title}</h3>
        <p className="muted" style={{ fontSize: 14 }}>{course.summary}</p>
      </div>
      {allowed ? (
        <Link className="btn secondary" href={`/academy/courses/${course.slug}`}>
          Open course <ArrowUpRight size={16} />
        </Link>
      ) : (
        <Link className="btn secondary" href="/academy/membership">
          <LockKeyhole size={16}/> Upgrade to unlock
        </Link>
      )}
    </article>
  );
}
