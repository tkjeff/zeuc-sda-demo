const cards=[["Identity","A movement called by God to share the eternal gospel, rooted in Scripture and the Sabbath.","/beliefs"],["Belief","28 Fundamental Beliefs, from Creation to the Second Coming, taught with Bible verses.","/beliefs"],["Impact","Education, health, ADRA, youth, women and community service across the Union.","/departments"]];
const depts=["Sabbath School","Youth Ministries","Womens Ministries","Health Ministries","Education","Publishing","Stewardship","Family Ministries"];
export default function Page(){return(<main>
<section className="relative"><img src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=2000&q=80" alt="Church worship" className="w-full object-cover" style={{height:620}}/>
<div className="absolute inset-0 bg-gradient-to-t from-[#071a30] via-[#071a30]/45 to-transparent"/>
<div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-14 text-white"><p className="font-extrabold tracking-widest text-amber-300">WELCOME TO ZEUC</p>
<h1 className="mt-4 max-w-5xl text-5xl font-black leading-tight sm:text-7xl">Behold, I am making all things new.</h1>
<p className="mt-5 max-w-3xl text-xl leading-relaxed">Revelation 21:5. We help people discover the Bibles life-changing truths, finding freedom, healing and hope in Jesus.</p>
<div className="mt-8 flex flex-wrap gap-4"><a href="/churches" className="rounded-full bg-amber-400 px-7 py-3.5 font-black text-[#0b2a4a]">Find a Church</a><a href="/prayer" className="rounded-full border-2 border-white px-7 py-3.5 font-black">Request Prayer</a><a href="/beliefs" className="rounded-full bg-white/15 px-7 py-3.5 font-black">Bible Study</a></div></div></section>
<section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 lg:grid-cols-3">{cards.map(c=><a key={c[0]} href={c[2]} className="glass rounded-3xl p-8"><h2 className="text-4xl font-black text-[#0b2a4a]">{c[0]}</h2><p className="mt-4 text-lg leading-relaxed text-slate-600">{c[1]}</p><p className="mt-5 font-black text-amber-600">Explore</p></a>)}</section>
<section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 lg:grid-cols-2">
<img src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1400&q=80" alt="Worship" className="h-96 w-full rounded-3xl object-cover"/>
<div><p className="font-extrabold tracking-widest text-amber-600">PRESIDENT WELCOME</p><h2 className="mt-3 text-5xl font-black leading-tight">A loving church family, open to you.</h2>
<p className="mt-5 text-lg leading-loose text-slate-600">Welcome online, your gateway to our church family, community events and services. Consider one another in order to stir up love and good works, not forsaking the assembling of ourselves together. Hebrews 10:24</p>
<a href="/events" className="mt-7 inline-block rounded-full bg-[#0b2a4a] px-7 py-3.5 font-black text-white">Upcoming Events</a></div></section>
<section className="bg-white py-16"><div className="mx-auto max-w-7xl px-5"><h2 className="text-5xl font-black">Departments and Ministries</h2>
<div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{depts.map(d=><a key={d} href="/departments" className="glass rounded-3xl p-7 text-xl font-black text-[#0b2a4a]">{d}</a>)}</div></div></section>
</main>)}
