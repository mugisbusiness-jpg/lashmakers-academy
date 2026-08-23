import { getCourses } from "@/lib/data";
import { requireMember } from "@/lib/session";
import { CourseCard } from "@/components/CourseCard";

export default async function CoursesPage() {
  const member = await requireMember();
  const courses = await getCourses();
  return (
    <>
      <div className="eyebrow">Course library</div>
      <h1 style={{ marginTop: 10 }}>Learn at your pace.</h1>
      <p className="muted" style={{maxWidth:620}}>Short, useful lessons designed to be watched, applied and revisited.</p>
      <div className="courseGrid" style={{marginTop:32}}>
        {courses.map((c) => <CourseCard key={c.id} course={c} plan={member.plan}/>)}
      </div>
    </>
  );
}
