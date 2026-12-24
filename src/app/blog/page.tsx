import {init,sql} from "@/lib/cms";
export const dynamic="force-dynamic";
export default async function Blog(){let posts:any[]=[];try{await init();posts=await sql()`SELECT * FROM posts WHERE published ORDER BY id DESC`}catch{}
return <main className="mx-auto max-w-7xl px-5 py-20 text-white"><h1 className="text-6xl">News and Stories</h1>
<div className="mt-12 grid gap-6 md:grid-cols-3">{posts.map(p=><article key={p.id} className="overflow-hidden rounded-3xl bg-[#0a3557]">{p.image&&<img src={p.image} alt={p.title} className="h-56 w-full object-cover"/>}<div className="p-7"><h2 className="text-3xl">{p.title}</h2><p className="mt-3 leading-relaxed text-sky-100">{p.excerpt}</p><p className="mt-4 leading-relaxed">{p.body}</p></div></article>)}</div>
{!posts.length&&<p className="mt-8 text-xl text-sky-200">No stories published yet. Admin can publish from dashboard.</p>}</main>}
