import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { adminMembership, createAdminClient } from "@/lib/supabase/server";
import { login, logout, saveStory, toggleStory } from "./actions";
import "./admin.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Moodik", robots: { index: false, follow: false } };
type Query = { notice?: string; q?: string; filter?: string; page?: string; edit?: string };
type Row = { id: string; name: string; destination: string; message: string; story: string; sort_order: number; published: boolean; is_demo: boolean; photo_url: string | null };
const select = "id,name,destination,message,story,sort_order,published,is_demo,photo_url";
const notices: Record<string, string> = {
  "login-failed": "Email atau kata sandi tidak sesuai. Coba lagi.",
  "not-admin": "Akun ini belum memiliki izin admin.",
  "saved": "Cerita berhasil disimpan.",
  "published": "Cerita sekarang tampil di website.",
  "hidden": "Cerita disembunyikan dari website.",
  "invalid-story": "Cek kembali semua isian dan format ID.",
  "id-exists": "ID cerita sudah digunakan. Gunakan ID yang berbeda.",
  "save-failed": "Perubahan belum tersimpan. Coba lagi.",
};
const success = new Set(["saved", "published", "hidden"]);
const pageSize = 20;

function Notice({ code }: { code?: string }) {
  return code && notices[code] ? <p role="status" className={"ad-notice " + (success.has(code) ? "ad-success" : "ad-error")}>{notices[code]}</p> : null;
}
function Logo() { return <Image src="/moodik-logo.webp" alt="Moodik" width={700} height={395} className="ad-logo" unoptimized />; }

function Login({ notice, signedIn }: { notice?: string; signedIn?: boolean }) {
  return <main className="ad-login">
    <div className="ad-login-card">
      <Logo />
      <h1>Admin Moodik</h1>
      <p className="ad-muted">Masuk dengan akun yang sudah mendapat izin admin.</p>
      <Notice code={notice} />
      {signedIn ? <form action={logout}><button className="ad-primary">Keluar</button></form> : <form action={login} className="ad-form">
        <label>Email<input name="email" type="email" autoComplete="username" placeholder="nama@email.com" required maxLength={254} /></label>
        <label>Kata sandi<input name="password" type="password" autoComplete="current-password" required /></label>
        <button type="submit" className="ad-primary">Masuk</button>
      </form>}
      <Link href="/" className="ad-back">← Kembali ke website</Link>
    </div>
  </main>;
}

function Editor({ row, suggestedId, nextOrder, notice }: { row?: Row; suggestedId: string; nextOrder: number; notice?: string }) {
  const isNew = !row;
  return <section className="ad-panel ad-editor" id="story-editor">
    <div className="ad-section-header"><div><h2>{isNew ? "Tambah cerita" : "Edit cerita"}</h2><p className="ad-muted">{isNew ? "Cerita baru disimpan sebagai draft secara default." : row.id}</p></div><Link className="ad-icon-close" href="/admin" aria-label="Tutup editor">×</Link></div>
    {notice && !success.has(notice) && <Notice code={notice} />}
    <form action={saveStory} className="ad-form">
      <input type="hidden" name="operation" value={isNew ? "new" : "edit"} />
      <label>ID cerita<input name="id" defaultValue={row?.id ?? suggestedId} pattern={isNew?"MDK-[0-9]{3,5}":"MDK-[0-9]{3,12}"} required readOnly={!isNew} maxLength={16} /></label>
      <div className="ad-form-grid"><label>Nama<input name="name" defaultValue={row?.name} required maxLength={120} /></label><label>Tujuan pulang<input name="destination" defaultValue={row?.destination} required maxLength={120} /></label></div>
      <label>Pesan singkat<textarea name="message" defaultValue={row?.message} rows={2} required maxLength={250} /></label>
      <label>Cerita lengkap<textarea name="story" defaultValue={row?.story} rows={5} required maxLength={3000} /></label>
      <label>Urutan tampil<input name="sort_order" type="number" min={0} max={1000000000} step={1} defaultValue={row?.sort_order ?? nextOrder} required /></label>
      <div className="ad-checks"><label><input type="checkbox" name="is_demo" defaultChecked={row?.is_demo ?? true} /> Data contoh (bukan pendaftar)</label><label><input type="checkbox" name="published" defaultChecked={row?.published ?? false} /> Tampilkan di landing page</label></div>
      <div className="ad-form-actions"><Link href="/admin" className="ad-secondary">Batal</Link><button type="submit" className="ad-primary">Simpan cerita</button></div>
    </form>
  </section>;
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const client = await createAdminClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return <Login notice={params.notice} />;
  if (!await adminMembership(client, user.id)) return <Login notice="not-admin" signedIn />;
  const q = (typeof params.q === "string" ? params.q : "").trim().slice(0, 100);
  const filter = ["published", "hidden", "demo", "real"].includes(params.filter ?? "") ? params.filter! : "all";
  const current = Math.min(100000, Math.max(1, Math.floor(Number(params.page) || 1)));
  let query = client.from("stories").select(select, { count: "exact" }).order("sort_order").order("id");
  if (q) query = query.ilike("name", "%" + q.replace(/[\\%_]/g, "\\$&") + "%");
  if (filter === "published") query = query.eq("published", true);
  if (filter === "hidden") query = query.eq("published", false);
  if (filter === "demo") query = query.eq("is_demo", true);
  if (filter === "real") query = query.eq("is_demo", false);
  const countQuery = () => client.from("stories").select("id", { count: "exact", head: true });
  const [list, total, live, demo, ids, edit] = await Promise.all([
    query.range((current - 1) * pageSize, current * pageSize - 1),
    countQuery(), countQuery().eq("published", true), countQuery().eq("is_demo", true),
    client.from("stories").select("id,sort_order").order("sort_order", { ascending: false }).limit(1000),
    params.edit && params.edit !== "new" && /^MDK-\d{3,12}$/.test(params.edit)
      ? client.from("stories").select(select).eq("id", params.edit).maybeSingle() : Promise.resolve({ data: null, error: null }),
  ]);
  const rows = (list.data ?? []) as Row[];
  const nextId = Math.max(0, ...(ids.data ?? []).filter(r=>/^MDK-[0-9]{3,5}$/.test(r.id)).map(r => Number(r.id.slice(4)) || 0)) + 1;
  const nextOrder = Math.max(0, ...(ids.data ?? []).map(r => r.sort_order)) + 1;
  const suggestedId = "MDK-" + String(nextId).padStart(3, "0");
  const totalCount = list.count ?? 0;
  const pageCount = Math.max(1, Math.ceil(totalCount / pageSize));
  const link = (page: number) => "/admin?" + new URLSearchParams({ q, filter, page: String(page) });
  const stats = [
    { label: "Total cerita", value: total.count, detail: "Semua cerita tersimpan" },
    { label: "Tampil di website", value: live.count, detail: "Published" },
    { label: "Disembunyikan", value: total.count === null || live.count === null ? null : total.count - live.count, detail: "Draft / tidak aktif" },
    { label: "Cerita contoh", value: demo.count, detail: "Bukan pendaftar asli" },
  ];
  return <main className="ad-shell">
    <aside className="ad-sidebar"><Logo /><div className="ad-side-label">ADMIN PANEL</div><nav aria-label="Menu admin"><Link className="ad-nav-active" href="/admin">▤ &nbsp; Kelola cerita</Link><Link href="/admin/pendaftar">◎ &nbsp; Pendaftar</Link><Link href="/">↗ &nbsp; Lihat website</Link></nav><p className="ad-sidebar-note">MOODIK 2027</p></aside>
    <div className="ad-content">
      <header className="ad-topbar"><div className="ad-mobile-brand"><Logo /></div><div className="ad-account"><span className="ad-account-dot" /><span>{user.email ?? "Admin"}</span><form action={logout}><button className="ad-secondary" type="submit">Keluar</button></form></div></header>
      <div className="ad-container">
        <nav className="ad-mobile-nav"><Link href="/admin" className="active">Kelola cerita</Link><Link href="/admin/pendaftar">Pendaftar</Link></nav>
        <div className="ad-page-heading"><div><p className="ad-eyebrow">DASHBOARD ADMIN</p><h1>Kelola cerita</h1><p className="ad-muted">Kelola cerita yang tampil di landing page Moodik.</p></div><Link href="/admin?edit=new#story-editor" className="ad-primary">+ Tambah cerita</Link></div>
        <Notice code={params.notice && !params.edit ? params.notice : undefined} />
        {(list.error || total.error || live.error || demo.error || ids.error) && <p role="alert" className="ad-notice ad-error">Sebagian data gagal dimuat. Muat ulang halaman.</p>}
        <div className="ad-stats">{stats.map(s => <div className="ad-stat" key={s.label}><p>{s.label}</p><strong>{s.value ?? "—"}</strong><small>{s.detail}</small></div>)}</div>
        {(params.edit === "new" || edit.data) && <Editor row={edit.data as Row | undefined ?? undefined} suggestedId={suggestedId} nextOrder={nextOrder} notice={params.notice} />}
        {params.edit && params.edit !== "new" && !edit.data && <p className="ad-notice ad-error">Cerita tidak ditemukan.</p>}
        <section className="ad-panel">
          <div className="ad-section-header"><div><h2>Daftar cerita</h2><p className="ad-muted">{totalCount} hasil</p></div></div>
          <form method="get" className="ad-filter" action="/admin"><input name="q" aria-label="Cari nama" placeholder="Cari nama..." defaultValue={q} /><select name="filter" aria-label="Filter cerita" defaultValue={filter}><option value="all">Semua status</option><option value="published">Tampil</option><option value="hidden">Disembunyikan</option><option value="demo">Data contoh</option><option value="real">Non-contoh</option></select><button className="ad-secondary" type="submit">Cari</button></form>
          <div className="ad-table-wrapper"><table className="ad-table"><thead><tr><th>ID / Nama</th><th>Tujuan</th><th>Pesan</th><th>Status</th><th>Aksi</th></tr></thead><tbody>
            {rows.map(row => <tr key={row.id}><td><strong>{row.name}</strong><small>{row.id}{row.is_demo && <span className="ad-demo"> · Contoh</span>}</small></td><td>{row.destination}</td><td><span className="ad-message">{row.message}</span></td><td><span className={"ad-pill " + (row.published ? "ad-live" : "ad-draft")}>{row.published ? "Tampil" : "Tersembunyi"}</span></td><td><div className="ad-row-actions"><Link className="ad-secondary ad-small" href={"/admin?edit=" + encodeURIComponent(row.id) + "#story-editor"}>Edit</Link><form action={toggleStory}><input type="hidden" name="id" value={row.id} /><input type="hidden" name="published" value={String(!row.published)} /><button type="submit" className="ad-secondary ad-small">{row.published ? "Sembunyikan" : "Tampilkan"}</button></form></div></td></tr>)}
            {rows.length === 0 && <tr><td colSpan={5} className="ad-empty">Tidak ada cerita yang sesuai.</td></tr>}
          </tbody></table></div>
          <div className="ad-pagination"><span>Halaman {current} dari {pageCount}</span><div>{current > 1 && <Link className="ad-secondary ad-small" href={link(current - 1)}>← Sebelumnya</Link>}{current < pageCount && <Link className="ad-secondary ad-small" href={link(current + 1)}>Berikutnya →</Link>}</div></div>
        </section>
        <p className="ad-footnote">Data cerita publik terpisah dari data pendaftaran. Formulir pendaftaran belum dibuka.</p>
      </div>
    </div>
  </main>;
}
