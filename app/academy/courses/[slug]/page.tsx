import { notFound } from "next/navigation";
import Link from "next/link";
import { getCourseBySlug, planAllows } from "@/lib/data";
import { requireMember } from "@/lib/session";
import { LessonPlayer } from "@/components/LessonPlayer";

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [member, course] = await Promise.all([requireMember(), getCourseBySlug(slug)]);
  if (!course) notFound();

  if (!planAllows(member.plan, course.required_plan)) {
    return (
      <div className="card" style={{maxWidth:650}}>
        <div className="eyebrow">Membership required</div>
        <h1 style={{marginTop:12}}>{course.title}</h1>
        <p className="muted">This course requires the {course.required_plan} plan.</p>
        <Link className="btn" href="/academy/membership">View membership</Link>
      </div>
    );
  }

  return (
    <>
      <div className="eyebrow">{course.duration_minutes} minute course</div>
      <h1 style={{marginTop:10}}>{course.title}</h1>
      <p className="muted" style={{maxWidth:720}}>{course.description}</p>
      <div style={{marginTop:30}}>
        <LessonPlayer lessons={course.lessons ?? []}/>
      </div>
    </>
  );
}
