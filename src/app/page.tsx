import Hero from "./hero";import Countdown from "./countdown";import HomeExtra from "./home-extra";
const mins=[["Youth Ministries","/event-youth.jpg","Young people trained for mission and service."],["Pathfinders","/event-pathfinder.jpg","Character, skills and faith for the next generation."],["Women Ministries","/event-women.jpg","Nurture, empower and reach out."],["Camp Meeting","/event-camp.jpg","Revival, fellowship and renewal."]];
export default function Home(){return <main className="overflow-hidden bg-[#f7fbfe] text-[#102a43]">
<Hero/><Countdown/>
<section className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:py-32">
<div><p className="flex items-center gap-4 font-black tracking-[.35em] text-[#0b6fae]"><span className="h-px w-14 bg-[#c9a227]"/>WELCOME TO ZEUC</p>
<h2 className="serif mt-6 text-5xl leading-[1.05] text-[#06263f] lg:text-7xl">A Union Family<br/><em className="text-[#0b6fae]">for Everyone</em></h2>
<p className="mt-7 max-w-xl text-xl leading-loose text-slate-600">Zimbabwe East Union Conference serves churches, schools and communities with one mission: growing in faith, living in hope, and sharing Gods love.</p>
<div className="mt-9 flex flex-wrap gap-4"><a href="/churches" className="rounded-full bg-[#0b4f7c] px-8 py-4 font-black text-white shadow-xl shadow-sky-900/20 hover:-translate-y-1">Discover ZEUC</a><a href="/visit" className="rounded-full border-2 border-[#0b4f7c] px-8 py-4 font-black text-[#0b4f7c] hover:bg-[#0b4f7c] hover:text-white">Plan Your Visit</a></div>
<div className="mt-12 grid grid-cols-3 divide-x divide-sky-100 border-y border-sky-100 py-6 text-center">{[["Sabbath","Worship"],["Mission","OneVoice27"],["Service","Community"]].map(x=><div key={x[0]}><b className="serif block text-2xl text-[#06263f]">{x[0]}</b><span className="text-xs font-black uppercase tracking-widest text-slate-500">{x[1]}</span></div>)}</div></div>
<div className="relative"><img src="/praying.jpg" alt="Hands in prayer" className="h-[620px] w-full rounded-[3rem] object-cover shadow-2xl"/>
<img src="/choir.jpg" alt="Choir worship" className="absolute -bottom-10 -left-6 hidden h-56 w-72 rounded-[2rem] border-8 border-white object-cover shadow-2xl md:block"/>
<div className="absolute -right-3 top-8 rounded-3xl bg-[#041c30]/90 px-6 py-5 text-white shadow-2xl backdrop-blur"><b className="serif text-2xl">OneVoice27</b><p className="text-sm font-bold text-sky-300">Mission for All</p></div></div></section>

<section className="bg-[#041c30] py-24 text-white lg:py-32"><div className="mx-auto max-w-[1400px] px-6">
<div className="flex flex-wrap items-end justify-between gap-6"><div><p className="font-black tracking-[.35em] text-[#c9a227]">GET CONNECTED</p><h2 className="serif mt-4 text-5xl lg:text-6xl">Ministries in Motion</h2></div><a href="/departments" className="rounded-full border border-white/30 px-7 py-3 font-black hover:bg-white hover:text-[#041c30]">All Ministries</a></div>
<div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">{mins.map((m,i)=><a key={m[0]} href="/departments" className={"group relative overflow-hidden rounded-[2rem] "+(i%2?"xl:translate-y-10":"")}>
<img src={m[1]} alt={m[0]} className="h-[430px] w-full object-cover transition duration-700 group-hover:scale-110"/>
<div className="absolute inset-0 bg-gradient-to-t from-[#041c30] via-[#041c30]/25 to-transparent"/><div className="absolute inset-x-0 bottom-0 p-7"><span className="text-[#c9a227]">0{i+1}</span><h3 className="serif mt-2 text-3xl">{m[0]}</h3><p className="mt-2 leading-relaxed text-sky-100">{m[2]}</p></div></a>)}</div></div></section>

<section className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-24 lg:grid-cols-[1.25fr_.75fr] lg:py-32">
<a href="/resources" className="group relative overflow-hidden rounded-[3rem] shadow-2xl"><img src="/preaching.jpg" alt="Pastor preaching" className="h-[520px] w-full object-cover transition duration-700 group-hover:scale-105"/>
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"/><span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-3xl text-[#0b4f7c] shadow-2xl">?</span>
<div className="absolute bottom-0 p-8 text-white"><p className="font-black tracking-[.3em] text-sky-300">FEATURED SERMON</p><h3 className="serif mt-2 text-4xl">Be Inspired by Gods Word</h3></div></a>
<div><p className="font-black tracking-[.35em] text-[#0b6fae]">FAITH IN ACTION</p><h2 className="serif mt-5 text-5xl leading-tight text-[#06263f]">Serving God.<br/>Serving People.</h2>
<p className="mt-6 text-lg leading-loose text-slate-600">From Sabbath worship to community outreach, ZEUC churches are places of prayer, Bible study, youth training and compassionate service.</p>
<div className="mt-8 space-y-4">{["Sabbath School 9:00 AM","Divine Worship 11:00 AM","Prayer Meeting Wednesday 6:00 PM"].map(x=><div key={x} className="flex items-center gap-4 rounded-2xl bg-white p-5 font-extrabold shadow-sm ring-1 ring-sky-100"><span className="h-3 w-3 rounded-full bg-[#c9a227]"/>{x}</div>)}</div></div></section>

<section className="relative overflow-hidden"><img src="/onevoice27-zim.jpg" alt="OneVoice27 Zimbabwe" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#041c30]/95 via-[#06263f]/80 to-transparent"/>
<div className="relative mx-auto max-w-[1400px] px-6 py-28 text-white lg:py-36"><p className="font-black tracking-[.35em] text-[#c9a227]">FEATURED MISSION</p>
<h2 className="serif mt-5 max-w-3xl text-5xl leading-tight lg:text-7xl">All Things New:<br/>Hope Starts Here</h2>
<p className="mt-6 max-w-2xl text-xl leading-loose text-sky-100">In September 2027, Adventists in every nation will proclaim Christ together with one voice. ZEUC joins Impact Zimbabwe 2027 across our territory.</p>
<a href="/events" className="mt-9 inline-block rounded-full bg-[#c9a227] px-9 py-4 font-black text-[#041c30] shadow-2xl hover:-translate-y-1">Join the Mission</a></div></section>

<HomeExtra/>
<section className="relative overflow-hidden bg-[#06263f] text-white"><img src="/bible-study.jpg" alt="Bible study" className="absolute inset-0 h-full w-full object-cover opacity-25"/>
<div className="relative mx-auto max-w-4xl px-6 py-24 text-center"><p className="font-black tracking-[.35em] text-sky-300">WE ARE PRAYING FOR YOU</p>
<h2 className="serif mt-5 text-5xl lg:text-6xl">There Is a Place for You Here</h2>
<p className="mx-auto mt-6 max-w-2xl text-xl leading-loose text-sky-100">Come as you are. Send a prayer request, plan a visit, or connect with a ministry today.</p>
<div className="mt-9 flex flex-wrap justify-center gap-4"><a href="/prayer" className="rounded-full bg-white px-9 py-4 font-black text-[#06263f]">Request Prayer</a><a href="/contact" className="rounded-full border-2 border-white px-9 py-4 font-black">Contact ZEUC</a></div></div></section>
</main>}
