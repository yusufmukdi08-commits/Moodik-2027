import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { adminMembership,createAdminClient } from "@/lib/supabase/server";
import { durationLabel } from "@/lib/registration";
import { logout } from "../actions";
import { publishApplicant,setOpen,setReview,setSelection } from "./actions";
import "../admin.css";
import "./applicants.css";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Pendaftar Moodik",robots:{index:false,follow:false}};
type Query={id?:string;q?:string;status?:string;page?:string;notice?:string};
const labels:Record<string,string>={pending:"Pending review",verified:"Terverifikasi",rejected:"Ditolak",selected:"Lolos seleksi",not_selected:"Tidak lolos"};
const notices:Record<string,string>={opened:"Pendaftaran sudah dibuka untuk publik.",closed:"Pendaftaran ditutup. Data yang sudah masuk tetap tersimpan.",saved:"Perubahan disimpan.",published:"Cerita sudah tampil di website.",hidden:"Cerita disembunyikan.",failed:"Perubahan gagal. Coba lagi.",invalid:"Data tidak valid.","publish-failed":"Publikasi gagal. Pastikan data terverifikasi dan izin publikasi tersedia."};
const failure=new Set(["invalid","failed","publish-failed"]);
function dateLabel(s:string){return new Date(s).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"});}
export default async function Applicants({searchParams}:{searchParams:Promise<Query>}){
  const qp=await searchParams;
  const client=await createAdminClient();const {data:{user}}=await client.auth.getUser();
  if(!user||!await adminMembership(client,user.id))redirect("/admin?notice=not-admin");
  const q=typeof qp.q==="string"?qp.q.trim().slice(0,100):"";
  const status=["pending","verified","rejected"].includes(qp.status??"")?qp.status!:"all";
  const current=Math.max(1,Math.min(100000,Math.floor(Number(qp.page)||1)));
  const id=typeof qp.id==="string"&&/^[0-9a-f-]{36}$/i.test(qp.id)?qp.id:"";
  let listQuery=client.from("registrations").select("id,registration_code,full_name,origin_city_id,destination,review_status,selection_status,consent_public,created_at",{count:"exact"}).order("created_at",{ascending:false});
  if(q)listQuery=listQuery.ilike("full_name","%"+q.replace(/[\\%_]/g,"\\$&")+"%");
  if(status!=="all")listQuery=listQuery.eq("review_status",status);
  const count=()=>client.from("registrations").select("id",{count:"exact",head:true});
  const [list,total,pending,verified,settings,cities,detail]=await Promise.all([
    listQuery.range((current-1)*20,current*20-1),count(),count().eq("review_status","pending"),count().eq("review_status","verified"),
    client.from("registration_settings").select("registration_open").eq("id",1).single(),
    client.from("registration_cities").select("id,name,province"),
    id?client.from("registrations").select("*").eq("id",id).maybeSingle():Promise.resolve({data:null,error:null})
  ]);
  const row=detail.data;
  const published=row?await client.from("stories").select("published").eq("registration_id",row.id).maybeSingle():null;
  const cityMap=new Map((cities.data??[]).map(c=>[c.id,c.name+", "+c.province]));
  const open=settings.data?.registration_open===true;
  const pageCount=Math.max(1,Math.ceil((list.count??0)/20));
  const pageLink=(page:number)=>"/admin/pendaftar?"+new URLSearchParams({q,status,page:String(page)});
  return <main className="ad-shell">
    <aside className="ad-sidebar"><Image src="/moodik-logo.webp" alt="Moodik" width={700} height={395} className="ad-logo" unoptimized/><div className="ad-side-label">ADMIN PANEL</div><nav aria-label="Menu admin"><Link href="/admin">▤ &nbsp; Kelola cerita</Link><Link className="ad-nav-active" href="/admin/pendaftar">◎ &nbsp; Pendaftar</Link><Link href="/">↗ &nbsp; Lihat website</Link></nav><p className="ad-sidebar-note">MOODIK 2027</p></aside>
    <div className="ad-content"><header className="ad-topbar"><div className="ad-mobile-brand"><Link href="/admin"><Image src="/moodik-logo.webp" alt="Moodik" width={700} height={395} className="ad-logo" unoptimized/></Link></div><div className="ad-account"><span className="ad-account-dot"/><span>{user.email??"Admin"}</span><form action={logout}><button type="submit" className="ad-secondary">Keluar</button></form></div></header>
    <div className="ad-container">
      <nav className="ap-mobile-nav"><Link href="/admin">Kelola cerita</Link><Link className="active" href="/admin/pendaftar">Pendaftar</Link></nav>
      <div className="ad-page-heading"><div><p className="ad-eyebrow">DASHBOARD ADMIN</p><h1>Pendaftar</h1><p className="ad-muted">Verifikasi kelengkapan, kelola seleksi dan publikasi cerita.</p></div><Link href="/daftar" className="ad-secondary">Lihat formulir ↗</Link></div>
      {qp.notice&&notices[qp.notice]&&<p role="status" className={"ad-notice "+(failure.has(qp.notice)?"ad-error":"ad-success")}>{notices[qp.notice]}</p>}
      {(list.error||total.error||pending.error||verified.error||settings.error||cities.error||detail.error)&&<p className="ad-notice ad-error">Sebagian data gagal dimuat. Muat ulang halaman.</p>}
      <div className="ap-setting ad-panel"><div><h2>Pendaftaran {open?"dibuka":"ditutup"}</h2><p className="ad-muted">{open?"Formulir menerima pendaftaran baru.":"Formulir dapat dilihat, tetapi pengiriman belum aktif."}</p></div><form action={setOpen}><input type="hidden" name="open" value={String(!open)}/><button className={open?"ad-secondary":"ad-primary"} disabled={!!settings.error}>{open?"Tutup pendaftaran":"Buka pendaftaran"}</button></form></div>
      <div className="ad-stats ap-stats">{[{label:"Total pendaftar",value:total.count},{label:"Pending review",value:pending.count},{label:"Terverifikasi",value:verified.count}].map(s=><div className="ad-stat" key={s.label}><p>{s.label}</p><strong>{s.value??"—"}</strong></div>)}</div>
      {row&&<section className="ad-panel ap-detail"><div className="ad-section-header"><div><h2>{row.full_name}</h2><p className="ad-muted">{row.registration_code} · {dateLabel(row.created_at)}</p></div><Link href="/admin/pendaftar" className="ad-icon-close" aria-label="Tutup detail">×</Link></div>
      <div className="ap-detail-body"><div className="ap-fields">
        {([["Kota asal",cityMap.get(row.origin_city_id)],["Kota tujuan",row.destination],["Email",row.email],["WhatsApp",row.whatsapp],["Instagram",row.instagram],["TikTok",row.tiktok||"—"],["Durasi tidak pulang",durationLabel(row.duration)],["Izin publikasi",row.consent_public?"Diizinkan":"Tidak diizinkan"]] as [string,string|undefined][]).map(([label,v])=><div key={label}><span>{label}</span><strong>{v??"—"}</strong></div>)}
      </div><div className="ap-documents"><div><h3>Foto profil</h3><a href={"/admin/files/"+row.id+"/profile"} target="_blank" rel="noreferrer"><img src={"/admin/files/"+row.id+"/profile"} alt="Foto profil pendaftar"/></a></div><div><h3>Bukti follow</h3><a href={"/admin/files/"+row.id+"/proof"} target="_blank" rel="noreferrer"><img src={"/admin/files/"+row.id+"/proof"} alt="Screenshot bukti follow"/></a></div></div>
      <div className="ap-answers"><h3>Bagaimana kabarmu?</h3><p>{row.condition}</p><h3>Alasan singkat</h3><p>{row.quote}</p><h3>Cerita lengkap</h3><p>{row.story}</p></div>
      <div className="ap-workflow"><form action={setReview}><input type="hidden" name="id" value={row.id}/><label>Status verifikasi<select name="review_status" defaultValue={row.review_status}><option value="pending">Pending review</option><option value="verified">Terverifikasi</option><option value="rejected">Ditolak</option></select></label><button className="ad-primary">Simpan verifikasi</button></form>
      <form action={setSelection}><input type="hidden" name="id" value={row.id}/><label>Status seleksi<select name="selection_status" defaultValue={row.selection_status}><option value="pending">Belum diputuskan</option><option value="selected">Lolos seleksi</option><option value="not_selected">Tidak lolos</option></select></label><button className="ad-primary">Simpan seleksi</button></form>
      <form action={publishApplicant}><input type="hidden" name="id" value={row.id}/><input type="hidden" name="publish" value={String(!published?.data?.published)}/><label>Publikasi cerita<span className="ad-muted">{published?.data?.published?"Tampil di website":row.review_status!=="verified"||!row.consent_public?"Butuh verifikasi dan izin peserta":"Belum ditampilkan"}</span></label><button className={published?.data?.published?"ad-secondary":"ad-primary"} disabled={!published?.data?.published&&(row.review_status!=="verified"||!row.consent_public)}>{published?.data?.published?"Sembunyikan cerita":"Publikasikan cerita"}</button></form></div>
      </div></section>}
      {id&&!row&&<p className="ad-notice ad-error">Pendaftar tidak ditemukan.</p>}
      <section className="ad-panel"><div className="ad-section-header"><div><h2>Daftar pendaftar</h2><p className="ad-muted">{list.count??0} hasil</p></div></div>
        <form action="/admin/pendaftar" method="get" className="ad-filter"><input name="q" defaultValue={q} placeholder="Cari nama..."/><select name="status" defaultValue={status} aria-label="Filter verifikasi"><option value="all">Semua status</option><option value="pending">Pending review</option><option value="verified">Terverifikasi</option><option value="rejected">Ditolak</option></select><button className="ad-secondary">Cari</button></form>
        <div className="ad-table-wrapper"><table className="ad-table"><thead><tr><th>Nama / ID</th><th>Kota asal</th><th>Tujuan</th><th>Verifikasi</th><th>Seleksi</th><th>Aksi</th></tr></thead><tbody>{(list.data??[]).map(r=><tr key={r.id}><td><strong>{r.full_name}</strong><small>{r.registration_code}</small></td><td>{cityMap.get(r.origin_city_id)??"—"}</td><td>{r.destination}</td><td><span className={"ad-pill "+(r.review_status==="verified"?"ad-live":"ad-draft")}>{labels[r.review_status]}</span></td><td>{r.selection_status==="pending"?"Belum diputuskan":labels[r.selection_status]}</td><td><Link href={"/admin/pendaftar?id="+r.id} className="ad-secondary ad-small">Lihat detail</Link></td></tr>)}{!(list.data??[]).length&&<tr><td colSpan={6} className="ad-empty">Belum ada pendaftar.</td></tr>}</tbody></table></div>
        <div className="ad-pagination"><span>Halaman {current} dari {pageCount}</span><div>{current>1&&<Link className="ad-secondary ad-small" href={pageLink(current-1)}>← Sebelumnya</Link>}{current<pageCount&&<Link className="ad-secondary ad-small" href={pageLink(current+1)}>Berikutnya →</Link>}</div></div>
      </section><p className="ad-footnote">Informasi pribadi hanya untuk tim internal. Status verifikasi dan seleksi berbeda dari izin publikasi.</p></div></div></main>;
}
