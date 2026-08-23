"use client";
export function LogoutButton({admin=false}:{admin?:boolean}) {
  async function logout() {
    await fetch(admin?"/api/admin/logout":"/api/access/logout",{method:"POST"});
    window.location.href=admin?"/admin/login":"/";
  }
  return <button className="btn secondary" onClick={logout}>Sign out</button>;
}
