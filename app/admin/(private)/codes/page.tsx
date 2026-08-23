import { listCodes } from "@/lib/data";
import { AdminCodeForm } from "@/components/AdminCodeForm";
export default async function Page(){
 const codes=await listCodes();
 return <>
  <div className="eyebrow">Invitation access</div><h1 style={{marginTop:10}}>Access codes.</h1>
  <div className="twoCol">
   <div className="card"><h2>Generate code</h2><AdminCodeForm/></div>
   <div className="card" style={{overflowX:"auto"}}><h2>Issued codes</h2><table className="table"><thead><tr><th>Code</th><th>Plan</th><th>Uses</th></tr></thead><tbody>{codes.map(c=><tr key={c.id}><td><strong>{c.code}</strong><div className="muted" style={{fontSize:11}}>{c.label}</div></td><td>{c.plan}</td><td>{c.uses_count}/{c.max_uses}</td></tr>)}</tbody></table></div>
  </div>
 </>
}
