import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/session";
import { AdminLogin } from "@/components/AdminLogin";
import { demoMode } from "@/lib/db";
export default async function Page(){ if(await isAdmin()) redirect("/admin"); return <AdminLogin demo={demoMode}/>; }
