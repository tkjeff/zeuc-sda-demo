"use client";
import {useEffect,useState} from "react";
const slides=[["/hero.jpg","Worship at church"],["/praying.jpg","People praying"],["/bible-study.jpg","Bible study"],["/preaching.jpg","Pastor preaching"],["/choir.jpg","Church choir"]];
const cards=[["Who We Are","A movement called by God to share the eternal gospel with every nation, tribe, language and people.","/churches"],["What We Believe","Scripture is our foundation, Jesus our Saviour, and the Sabbath our weekly reminder of Gods creative and redemptive power.","/beliefs"],["What We Do","Following Jesus example through churches, schools, health ministry and community service across Zimbabwe East.","/departments"]];
const depts=["Sabbath School","Youth Ministries","Womens Ministries","Mens Ministries","Health Ministries","Education","Stewardship","Communication"];
export default function Home(){const [i,setI]=useState(0);useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),4500);return()=>clearInterval(t)},[]);
return <main className="bg-white text-[#102a43]">
<section className="relative overflow-hidden bg-[#06263f] text-white">
{slides.map((s,n)=><img key={s[0]} src={s[0]} alt={s[1]} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000" style={{opacity:n===i?1:0}}/>)}
<div className="absolute inset-0 bg-gradient-to-t from-[#041c30] via-[#06263f]/55 to-[#0b4f7c]/20"/>
<div className="relative mx-auto flex min-h-[640px] max-w-7xl flex-col justify-end px-5 pb-16 pt-40">
<p className="font-extrabold tracking-[.25em] text-sky-200">ZIMBABWE EAST UNION CONFERENCE</p>
<h1 className="mt-4 max-w-5xl text-5xl font-black leading-tight sm:text-7xl">Behold, I am making all things new.</h1>
<p className="mt-5 max-w-3xl text-xl leading-relaxed text-sky-50">Revelation 21:5. Discover the Bible life-changing truths, finding freedom, healing and hope in Jesus.</p>
<div className="mt-8 flex flex-wrap gap-4"><a href="/churches" className="rounded-full bg-white px-7 py-3.5 font-black text-[#0b4f7c]">Find a Church</a><a href="/prayer" className="rounded-full bg-[#0b6fae] px-7 py-3.5 font-black text-white">Request Prayer</a><a href="/beliefs" className="rounded-full border-2 border-white px-7 py-3.5 font-black">Bible Study</a></div>
<div className="mt-10 flex gap-2">{slides.map((s,n)=><button key={s[0]} aria-label={s[1]} onClick={()=>setI(n)} className="h-2 rounded-full bg-white" style={{width:n===i?42:18,opacity:n===i?1:.45}}/>)}</div>
</div></section>
<section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 lg:grid-cols-3">{cards.map(c=><a key={c[0]} href={c[2]} className="rounded-3xl border border-sky-100 bg-[#f2f8fc] p-8"><h2 className="text-4xl font-black text-[#0b4f7c]">{c[0]}</h2><p className="mt-4 text-lg leading-relaxed text-slate-600">{c[1]}</p><p className="mt-5 font-black text-[#0b6fae]">Explore</p></a>)}</section>
<section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 lg:grid-cols-2"><img src="/church.jpg" alt="Adventist church" className="h-96 w-full rounded-3xl object-cover"/>
<div><p className="font-extrabold tracking-widest text-[#0b6fae]">PRESIDENT WELCOME</p><h2 className="mt-3 text-5xl font-black leading-tight text-[#06263f]">A loving church family, open to you.</h2>
<p className="mt-5 text-lg leading-loose text-slate-600">Welcome online, your gateway to our church family, community events and services. Consider one another in order to stir up love and good works, not forsaking the assembling of ourselves together. Hebrews 10:24</p>
<a href="/events" className="mt-7 inline-block rounded-full bg-[#0b4f7c] px-7 py-3.5 font-black text-white">Upcoming Events</a></div></section>
<section className="bg-[#eaf4fb] py-16"><div className="mx-auto max-w-7xl px-5"><h2 className="text-5xl font-black text-[#06263f]">Departments and Ministries</h2>
<div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{depts.map(d=><a key={d} href="/departments" className="rounded-3xl bg-white p-7 text-xl font-black text-[#0b4f7c] shadow-sm">{d}</a>)}</div></div></section>
</main>}
