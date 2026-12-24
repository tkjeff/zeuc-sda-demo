"use client";import {useState} from "react";
export default function Chatbot(){const [open,setOpen]=useState(false);const [input,setInput]=useState("");const [msgs,setMsgs]=useState([{from:"bot",text:"Hello, I am Adventist Assistant. How can I help you today?"}]);
async function send(){if(!input.trim())return;const q=input;setInput("");setMsgs(m=>[...m,{from:"me",text:q},{from:"bot",text:"Thinking..."}]);
try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q})});const d=await r.json();
setMsgs(m=>[...m.slice(0,-1),{from:"bot",text:d.reply}])}catch{setMsgs(m=>[...m.slice(0,-1),{from:"bot",text:"Sorry, please try again or visit /contact"}])}}
return <div className="fixed bottom-5 right-5 z-[100] font-sans">
{open&&<div className="mb-4 flex h-[520px] w-[min(92vw,390px)] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-sky-100">
<div className="bg-[#0b4f7c] p-5 text-white"><b className="text-xl">Adventist Assistant</b><p className="text-sm text-sky-100">Ready to help with your questions</p></div>
<div className="flex-1 space-y-3 overflow-y-auto bg-[#f2f8fc] p-4">{msgs.map((m,i)=><div key={i} className={m.from==="me"?"ml-10 rounded-2xl bg-[#0b6fae] p-3.5 text-white":"mr-10 rounded-2xl bg-white p-3.5 text-[#06263f] shadow-sm"}>{m.text}</div>)}</div>
<div className="flex gap-2 border-t p-3"><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask about Sabbath, prayer, events..." className="min-w-0 flex-1 rounded-full border border-sky-200 px-4 py-3 text-black outline-none focus:border-[#0b6fae]"/><button onClick={send} className="rounded-full bg-[#0b4f7c] px-5 font-black text-white">Send</button></div></div>}
<button onClick={()=>setOpen(!open)} className="ml-auto flex items-center gap-2 rounded-full bg-[#0b4f7c] px-6 py-4 font-black text-white shadow-xl transition hover:bg-[#0b6fae]"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-300"/>{open?"Close":"Adventist Assistant"}</button>
</div>}
