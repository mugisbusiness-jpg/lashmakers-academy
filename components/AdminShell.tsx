import Link from "next/link";
import { LogoutButton } from "./LogoutButton";

export function AdminShell({children}:{children:React.ReactNode}){
 const links=[["/admin","Overview"],["/admin/courses","Courses"],["/admin/live","Live"],["/admin/members","Members"],["/admin/codes","Codes"],["/admin/settings","Settings"]] as const;
 return <div className="shell">
  <aside className="sidebar">
    <div className="brand">ACADEMY <span>ADMIN</span></div>
    <nav className="nav">{links.map(([h,l])=><Link href={h} key={h}>{l}</Link>)}</nav>
    <div className="sidebarBottom"><LogoutButton admin/></div>
  </aside>
  <main className="main">{children}</main>
 </div>
}
