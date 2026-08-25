"use client";

import Link from "next/link";
import { GraduationCap, Settings, UserRound } from "lucide-react";

type Props = {
  active?: "courses" | "library" | "admin" | "";
};

export default function TopNav({ active = "" }: Props) {
  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brandMark">
          <GraduationCap size={20} />
        </span>
        <span>
          <strong>Lashmaker Academy</strong>
          <small>Classic Course</small>
        </span>
      </Link>

      <nav className="navlinks">
        <Link className={active === "courses" ? "active" : ""} href="/">
          Courses
        </Link>
        <Link
          className={active === "library" ? "active" : ""}
          href="/library"
        >
          <UserRound size={15} /> My Library
        </Link>
        <Link className={active === "admin" ? "active" : ""} href="/admin">
          <Settings size={15} /> Admin
        </Link>
      </nav>
    </header>
  );
}
