import React,{useEffect,useState} from 'react';
import {invoke} from '@forge/bridge';
export default function App(){
 const [items,setItems]=useState([]); const [form,setForm]=useState({name:'',deadline:'',prize:'',url:''});
 useEffect(()=>{invoke('getContests').then(setItems)},[]);
 const days=d=>Math.ceil((new Date(d)-new Date())/86400000);
 return <div style={{fontFamily:'sans-serif',padding:16}}><h2>Contest Tracker</h2>
 <p>Never miss a contest deadline inside Jira.</p>
 {items.map(i=><div key={i.id} style={{border:'1px solid #ddd',padding:10,margin:8}}><b>{i.name}</b> — D-{days(i.deadline)}<br/>{i.deadline} · {i.prize} · {i.status}<br/><button onClick={()=>invoke('toggleStatus',{id:i.id}).then(setItems)}>Toggle submitted</button></div>)}
 <h3>Add contest</h3>{['name','deadline','prize','url'].map(k=><input key={k} placeholder={k} type={k==='deadline'?'date':'text'} onChange={e=>setForm({...form,[k]:e.target.value})} style={{display:'block',margin:6}}/>)}
 <button onClick={()=>invoke('addContest',form).then(setItems)}>Add</button></div>;
}
