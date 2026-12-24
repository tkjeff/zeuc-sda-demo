"use client";import {useState} from "react";
export default function Login(){const [f,setF]=useState({name:"",email:"",password:""});const [m,setM]=useState("");
async function go(action:string){setM("Please wait...");
try{const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...f,action})});
const d=await r.json().catch(()=>({error:"Server error "+r.status}));
if(d.ok){setM("Success, opening admin dashboard...");location.href="/admin"}else setM(d.error||"Failed")}catch(e:any){setM("Network error: "+e.message)}}
return <main className="relative z-50 mx-auto max-w-xl px-5 py-20 text-white"><h1 className="text-5xl">Admin Login</h1><p className="mt-3 text-sky-200">First registered user becomes Admin.</p>
{["name","email","password"].map(k=><input key={k} type={k==="password"?"password":"text"} placeholder={k} className="mt-5 w-full rounded-2xl bg-white p-4 text-lg text-black" onChange={e=>setF({...f,[k]:e.target.value})}/>)}
<p className="mt-4 min-h-6 font-bold text-amber-300">{m}</p>
<div className="mt-6 flex gap-4"><button type="button" onClick={()=>go("login")} className="cursor-pointer rounded-full bg-white px-8 py-4 font-black text-[#0b4f7c]">Login</button><button type="button" onClick={()=>go("register")} className="cursor-pointer rounded-full border-2 border-white px-8 py-4 font-black">Register</button></div></main>}
