"use client";
import {useEffect,useState} from "react";
export default function CmsItems({kind}:{kind:string}){
const [items,setItems]=useState<any[]>([]);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setItems(j[kind]||[])).catch(()=>{})},[kind]);
useEffect(()=>{if(items.length)document.querySelectorAll("article").forEach((a:any)=>{if(!a.closest("#cms-live"))a.style.display="none"})},[items]);
if(!items.length)return null;
const title=kind==="events"?"Latest Church Events":kind==="posts"?"Latest Church News":kind==="sermons"?"Latest Sermons":"Church Ministries";
return <section id="cms-live" className="mx-auto max-w-[1500px] px-6 py-14">
<p className="font-extrabold tracking-widest text-[#0b6fae]">FROM ZEUC DASHBOARD</p>
<h2 className="mt-3 text-5xl font-normal text-[#06263f]">{title}</h2>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((x:any)=><article key={x.id} className="overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm">
{x.video?<video src={x.video} controls className="h-52 w-full bg-black object-cover"/>:x.image&&<img src={x.image} alt="" className="h-52 w-full object-cover"/>}
<div className="p-6"><h3 className="text-2xl font-black text-[#06263f]">{x.title||x.name}</h3>
<p className="mt-2 font-bold text-[#0b6fae]">{[x.date,x.location,x.preacher,x.leader,x.meeting,x.scripture].filter(Boolean).join(" | ")}</p>
<p className="mt-3 leading-relaxed text-slate-600">{x.description||x.excerpt||x.body||""}</p>
{x.link&&<a href={x.link} target="_blank" className="mt-4 inline-block rounded-full bg-[#0b4f7c] px-6 py-3 font-black text-white">Watch / Listen</a>}
</div></article>)}</div></section>}
