import { createClient } from "npm:@supabase/supabase-js@2.121.0";

const bucket = "moodik-registration-files";
const allowedOrigins = new Set(["https://moodik-2027.vercel.app","http://localhost:3000","http://127.0.0.1:3000"]);
const maxFile = 5 * 1024 * 1024;
const maxBody = 11 * 1024 * 1024;
const MAX = { full_name:120, email:254, instagram:100, tiktok:200, condition:300, quote:100, story:1000 } as const;
function keys(name: string): Record<string,string> {
  try { return JSON.parse(Deno.env.get(name) || "{}"); } catch { return {}; }
}
function cors(origin: string | null) {
  return { "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://moodik-2027.vercel.app",
    "Access-Control-Allow-Headers":"apikey, authorization, content-type, x-client-info",
    "Access-Control-Allow-Methods":"POST, OPTIONS", "Vary":"Origin", "Cache-Control":"no-store" };
}
function json(origin: string | null, status:number, body: Record<string,unknown>) {
  return new Response(JSON.stringify(body),{status,headers:{...cors(origin),"Content-Type":"application/json; charset=utf-8","X-Content-Type-Options":"nosniff"}});
}
function clean(f:FormData,name:string,max:number,min=1) {
  const item=f.get(name); if(typeof item!=="string") throw new Error("VALIDATION");
  const value=item.trim(); if(value.length<min||value.length>max) throw new Error("VALIDATION");
  return value;
}
function whatsapp(value:string) {
  let digits=value.replace(/[^0-9]/g,"");
  if(digits.startsWith("0")) digits="62"+digits.slice(1);
  if(!/^62[0-9]{7,13}$/.test(digits)) throw new Error("VALIDATION");
  return "+"+digits;
}
function tiktok(value:string) {
  if(!value) return null;
  if(/^@?[A-Za-z0-9._]{1,40}$/.test(value)) return value.startsWith("@")?value:"@"+value;
  try { const u=new URL(value); if(u.protocol==="https:"&&!u.username&&!u.password&&(u.hostname==="tiktok.com"||u.hostname.endsWith(".tiktok.com"))&&u.pathname.length>1) return u.toString(); } catch {}
  throw new Error("VALIDATION");
}
async function boundedForm(req:Request) {
  const contentType=req.headers.get("content-type")||"";
  if(!contentType.startsWith("multipart/form-data;")||!req.body) throw new Error("VALIDATION");
  if(Number(req.headers.get("content-length")||0)>maxBody) throw new Error("TOO_LARGE");
  const reader=req.body.getReader(); const parts:Uint8Array[]=[]; let size=0;
  while(true) { const {done,value}=await reader.read(); if(done)break; size+=value.length;
    if(size>maxBody){await reader.cancel();throw new Error("TOO_LARGE");} parts.push(value); }
  const all=new Uint8Array(size); let at=0; for(const part of parts){all.set(part,at);at+=part.length;}
  return new Response(all,{headers:{"Content-Type":contentType}}).formData();
}
type ImageFile={bytes:Uint8Array;mime:string;extension:string};
async function imageFile(form:FormData,field:string,profile=false):Promise<ImageFile> {
  const value=form.get(field);
  if(!(value instanceof File)||value.size<12||value.size>maxFile)throw new Error("FILE");
  let b=new Uint8Array(await value.arrayBuffer());
  if(b[0]===0xff&&b[1]===0xd8&&b[b.length-2]===0xff&&b[b.length-1]===0xd9){
    if(profile) {
      // Remove JPEG APP metadata and comments, including EXIF/GPS, before public display.
      const segments:Uint8Array[]=[b.slice(0,2)]; let p=2; let foundScan=false;
      while(p+3<b.length) {
        if(b[p]!==255)throw new Error("FILE");
        const marker=b[p+1]; if(marker===0xda){segments.push(b.slice(p));foundScan=true;break;}
        if(marker===0xd9||marker===0x00)throw new Error("FILE");
        const length=(b[p+2]<<8)|b[p+3]; if(length<2||p+2+length>b.length)throw new Error("FILE");
        const end=p+2+length;
        if(!(marker>=0xe1&&marker<=0xef)&&marker!==0xfe)segments.push(b.slice(p,end));
        p=end;
      }
      if(!foundScan)throw new Error("FILE");
      const total=segments.reduce((n,v)=>n+v.length,0); const filtered=new Uint8Array(total); let offset=0;
      for(const segment of segments){filtered.set(segment,offset);offset+=segment.length;} b=filtered;
    }
    return {bytes:b,mime:"image/jpeg",extension:"jpg"};
  }
  if(profile)throw new Error("FILE");
  if(b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71&&b[4]===13&&b[5]===10&&b[6]===26&&b[7]===10)return {bytes:b,mime:"image/png",extension:"png"};
  if(String.fromCharCode(...b.slice(0,4))==="RIFF"&&String.fromCharCode(...b.slice(8,12))==="WEBP")return {bytes:b,mime:"image/webp",extension:"webp"};
  throw new Error("FILE");
}
Deno.serve(async(req:Request)=>{
  const origin=req.headers.get("origin");
  if(origin&&!allowedOrigins.has(origin))return json(origin,403,{error:"Akses tidak diizinkan."});
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors(origin)});
  if(req.method!=="POST")return json(origin,405,{error:"Metode tidak diizinkan."});
  const publicKeys=[...Object.values(keys("SUPABASE_PUBLISHABLE_KEYS")),Deno.env.get("SUPABASE_ANON_KEY")||""].filter(Boolean);
  if(!publicKeys.includes(req.headers.get("apikey")||""))return json(origin,401,{error:"Akses tidak valid."});
  const secret=keys("SUPABASE_SECRET_KEYS").default||Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const url=Deno.env.get("SUPABASE_URL");
  if(!secret||!url)return json(origin,503,{error:"Layanan belum tersedia."});
  const db=createClient(url,secret,{auth:{persistSession:false,autoRefreshToken:false}});
  let paths:string[]=[];
  try{
    const setting=await db.from("registration_settings").select("registration_open").eq("id",1).single();
    if(setting.error)return json(origin,503,{error:"Pendaftaran belum dapat diakses. Coba lagi nanti."});
    if(!setting.data.registration_open)return json(origin,409,{error:"Pendaftaran belum dibuka."});
    const ip=req.headers.get("cf-connecting-ip")||req.headers.get("x-real-ip")||req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim()||"unknown";
    const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(secret+"|"+ip));
    const fingerprint=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,"0")).join("");
    const rate=await db.rpc("reserve_registration_attempt",{p_fingerprint:fingerprint});
    if(rate.error)return json(origin,503,{error:"Pendaftaran belum dapat diakses. Coba lagi nanti."});
    if(!rate.data)return json(origin,429,{error:"Terlalu banyak percobaan. Coba kembali beberapa menit lagi."});

    const form=await boundedForm(req);
    if(String(form.get("website")||""))throw new Error("VALIDATION"); // honeypot
    const email=clean(form,"email",MAX.email).toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error("VALIDATION");
    const instagram=clean(form,"instagram",MAX.instagram);
    if(!/^@?[A-Za-z0-9._]{1,30}$/.test(instagram))throw new Error("VALIDATION");
    const destination=clean(form,"destination",20),duration=clean(form,"duration",10);
    if(!["Semarang","Solo","Surabaya"].includes(destination)||!["lt1","1to3","gt3"].includes(duration))throw new Error("VALIDATION");
    const origin_city_id=clean(form,"origin_city_id",4,4);
    if(!/^\d{4}$/.test(origin_city_id)||form.get("consent_data")!=="true")throw new Error("VALIDATION");
    const city=await db.from("registration_cities").select("id").eq("id",origin_city_id).maybeSingle();
    if(city.error||!city.data)throw new Error("VALIDATION");
    const id=crypto.randomUUID();
    const profile=await imageFile(form,"profile",true);
    const proof=await imageFile(form,"proof");
    const profile_path=id+"/profile.jpg",proof_path=id+"/proof."+proof.extension;
    const record={id,full_name:clean(form,"full_name",MAX.full_name,2),origin_city_id,email,
      whatsapp:whatsapp(clean(form,"whatsapp",32)),instagram:instagram.startsWith("@")?instagram:"@"+instagram,
      tiktok:tiktok(clean(form,"tiktok",MAX.tiktok,0)),destination,duration,
      condition:clean(form,"condition",MAX.condition),quote:clean(form,"quote",MAX.quote),story:clean(form,"story",MAX.story),
      profile_path,proof_path,consent_data:true,consent_public:form.get("consent_public")==="true",consent_version:"2027-v1"};
    const duplicate=await db.from("registrations").select("id").eq("email",email).maybeSingle();
    if(duplicate.error)return json(origin,503,{error:"Pendaftaran belum dapat diakses. Coba lagi nanti."});
    if(duplicate.data)return json(origin,409,{error:"Data dengan email tersebut sudah pernah diterima. Hubungi tim Moodik jika perlu bantuan."});
    for(const [path,file] of [[profile_path,profile],[proof_path,proof]] as [string,ImageFile][]){
      const uploaded=await db.storage.from(bucket).upload(path,file.bytes,{contentType:file.mime,upsert:false,cacheControl:"0"});
      if(uploaded.error)throw new Error("UPLOAD");
      paths.push(path);
    }
    const inserted=await db.from("registrations").insert(record).select("registration_code").single();
    if(inserted.error){
      await db.storage.from(bucket).remove(paths);paths=[];
      if(inserted.error.code==="23505")return json(origin,409,{error:"Data dengan email tersebut sudah pernah diterima."});
      if(inserted.error.message.includes("REGISTRATION_CLOSED"))return json(origin,409,{error:"Pendaftaran belum dibuka."});
      return json(origin,500,{error:"Pendaftaran belum berhasil disimpan. Coba lagi."});
    }
    paths=[];
    return json(origin,201,{registration_code:inserted.data.registration_code});
  }catch(e){
    if(paths.length)await db.storage.from(bucket).remove(paths);
    const code=e instanceof Error?e.message:"";
    if(code==="TOO_LARGE")return json(origin,413,{error:"Ukuran unggahan terlalu besar."});
    if(code==="FILE")return json(origin,400,{error:"File gambar tidak sesuai. Gunakan JPG, PNG, atau WEBP, maksimal 5 MB per file."});
    if(code==="VALIDATION")return json(origin,400,{error:"Periksa kembali data dan pilihan kota yang diisi."});
    // Do not log submitted data, tokens, file names, or raw errors.
    return json(origin,500,{error:"Pendaftaran belum berhasil. Coba lagi."});
  }
});
