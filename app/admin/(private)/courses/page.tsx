import { getCourses } from "@/lib/data";
import { AdminCourseForm } from "@/components/AdminCourseForm";
import { AdminLessonForm } from "@/components/AdminLessonForm";

export default async function Page(){
 const courses=await getCourses();
 return <>
  <div className="eyebrow">Content</div><h1 style={{marginTop:10}}>Courses.</h1>
  <div className="twoCol">
   <div className="card"><h2>New course</h2><AdminCourseForm/></div>
   <div className="card"><h2>Published</h2>
    <div className="list">{courses.map(c=><div className="row" key={c.id}><div><strong>{c.title}</strong><div className="muted" style={{fontSize:12,marginTop:5}}>{c.duration_minutes} min · {c.required_plan}</div></div><span className="badge">{c.lessons?.length||0} lessons</span></div>)}</div>
   </div>
  </div>
  <div className="card" style={{marginTop:18,maxWidth:820}}>
    <h2>Add lesson / streaming video</h2>
    <p className="muted" style={{fontSize:13}}>Paste a protected or self-hosted video URL now; a full upload/transcoding pipeline can be added next.</p>
    <AdminLessonForm courses={courses}/>
  </div>
 </>
}
