import Link from "next/link";
import type { Member } from "@/lib/types";
import { BookOpen, Home, Radio, UserRound, CreditCard } from "lucide-react";

export function AppShell({ member, children }: { member: Member; children: React.ReactNode }) {
  const links = [
    ["/academy", "Home", Home],
    ["/academy/courses", "Courses", BookOpen],
    ["/academy/live", "Live", Radio],
    ["/academy/membership", "Membership", CreditCard],
    ["/academy/account", "Profile", UserRound],
  ] as const;

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">LASHMAKERS <span>ACADEMY</span></div>
        <nav className="nav">
          {links.map(([href, label, Icon]) => (
            <Link href={href} key={href}><Icon size={16} style={{ marginRight: 9, verticalAlign: "middle" }} />{label}</Link>
          ))}
        </nav>
        <div className="sidebarBottom">
          <div className="muted" style={{ fontSize: 12 }}>{member.name}</div>
          <div style={{ fontSize: 12, marginTop: 5, textTransform: "uppercase" }}>{member.plan} member</div>
        </div>
      </aside>
      <main className="main">{children}</main>
      <nav className="mobileNav">
        {links.slice(0,4).map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}
      </nav>
    </div>
  );
}
