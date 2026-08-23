
import { listMembers } from "@/lib/data";
import { AdminMemberForm } from "@/components/AdminMemberForm";
export default async function Page(){
 const members=await listMembers();
 return <>
  <div className="eyebrow">Audience</div><h1 style={{marginTop:10}}>Members.</h1>
  <div className="twoCol">
    <div className="card"><h2>Add member</h2><AdminMemberForm/></div>
    <div className="card" style={{overflowX:"auto"}}><h2>Current members</h2><table className="table"><thead><tr><th>Member</th><th>Plan</th><th>Status</th></tr></thead><tbody>{members.map(m=><tr key={m.id}><td><strong>{m.name}</strong><div className="muted" style={{fontSize:11}}>{m.email}</div></td><td>{m.plan}</td><td>{m.subscription_status}</td></tr>)}</tbody></table></div>
  </div>
 </>
}
