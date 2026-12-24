import "./globals.css";
const church="Seventh"+"-day Adventist Church";
export const metadata={title:"Zimbabwe East Union Conference | "+church,description:"Growing in Faith. Living in Hope. Sharing Gods Love."};
const links=[["Home","/"],["About Us","/churches"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Worship & Services","/events"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Dashboard","/login"],["Contact","/contact"]];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<header className="sticky top-0 z-50 bg-white text-[#06263f] shadow-sm"><div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-6 py-3">
<a href="/" className="flex items-center gap-3"><img src="/logo.webp" alt="SDA logo" className="h-14 w-14 object-contain"/><span className="leading-tight"><b className="block text-lg text-[#0b4f7c]">{church}</b><small className="font-bold text-slate-500">Zimbabwe East Union Conference</small></span></a>
<nav className="flex flex-wrap items-center gap-5 text-[15px] font-bold">{links.map((l,n)=><a key={l[0]} href={l[1]} className={n===0?"border-b-2 border-[#0b6fae] pb-1 text-[#0b6fae]":"hover:text-[#0b6fae]"}>{l[0]}{n>0&&n<6?" v":""}</a>)}
<a href="/churches" className="rounded-full bg-[#0b4f7c] px-6 py-3 font-black text-white">I am New Here</a></nav></div></header>
{children}
<footer className="bg-[#041c30] text-sky-100"><div className="mx-auto grid max-w-[1500px] gap-10 px-6 py-14 md:grid-cols-5">
<div><div className="flex items-center gap-3"><img src="/logo.webp" alt="SDA logo" className="h-14 w-14 object-contain"/><b className="text-xl text-white">{church}</b></div><p className="mt-4 leading-relaxed">A global church, a local family, sharing the everlasting gospel.</p></div>
<div><b className="text-white">Quick Links</b>{links.slice(0,6).map(l=><a key={l[0]} href={l[1]} className="mt-3 block hover:text-white">{l[0]}</a>)}</div>
<div><b className="text-white">Worship Service Times</b><p className="mt-3 leading-loose">Sabbath School: 9:00 AM<br/>Divine Worship: 11:00 AM<br/>Prayer Meeting: Wed 6:00 PM</p></div>
<div><b className="text-white">Our Address</b><p className="mt-3 leading-loose">Harare, Zimbabwe<br/>Zimbabwe East Union Conference<br/>info@adventist.org.zw</p></div>
<div><p className="serif text-3xl italic leading-snug text-white">Reaching People.<br/>Changing Lives.</p></div>
</div><div className="border-t border-white/10 px-6 py-5 text-center text-sm">2026 {church}. All Rights Reserved. <span className="float-right">Privacy Policy | Terms of Use | Sitemap</span></div></footer>
</body></html>}
