"use client";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ChangeEvent, type KeyboardEvent} from "react";
import Image from "next/image";
import Link from "next/link";
import { destinationOptions, durationOptions, type City } from "@/lib/registration";

const steps=["Data diri","Perjalanan pulang","Apa kabarmu?","Kelengkapan"];
const headings=["Kenalan dulu, yuk!","Ke mana kamu ingin pulang?","Apa kabarmu?","Sedikit lagi, ya!"];
const descriptions=["Lengkapi data dirimu agar tim Moodik bisa menghubungimu.","Pilih kota tujuan dan ceritakan sudah berapa lama kamu merantau.","Setiap orang punya alasan untuk pulang. Kami ingin mendengar ceritamu.","Lengkapi foto profil dan bukti follow untuk menyelesaikan pendaftaran."];
const MAX_FILE=5*1024*1024;
const initial={full_name:"",origin_city_id:"",email:"",whatsapp:"",instagram:"",tiktok:"",destination:"",duration:"",condition:"",quote:"",story:""};
type Fields=typeof initial;

function CityPicker({cities,value,onChange}:{cities:City[];value:string;onChange:(id:string)=>void}){
  const selected=cities.find(c=>c.id===value);
  const [query,setQuery]=useState(selected?selected.name+", "+selected.province:"");
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(-1);
  const matches=useMemo(()=>{
    const words=query.toLocaleLowerCase("id").trim().split(/\s+/).filter(Boolean);
    return cities.filter(c=>words.every(w=>(c.name+" "+c.province).toLocaleLowerCase("id").includes(w))).slice(0,12);
  },[cities,query]);
  function choose(city:City){onChange(city.id);setQuery(city.name+", "+city.province);setOpen(false);setActive(-1);}
  function keyDown(e:KeyboardEvent<HTMLInputElement>){
    if(e.key==="Escape"){setOpen(false);return;}
    if(e.key==="ArrowDown"){e.preventDefault();setOpen(true);setActive(i=>Math.min(i+1,matches.length-1));}
    if(e.key==="ArrowUp"){e.preventDefault();setActive(i=>Math.max(i-1,0));}
    if(e.key==="Enter"&&open&&active>=0&&matches[active]){e.preventDefault();choose(matches[active]);}
  }
  return <div className="rg-field rg-city" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}>
    <label htmlFor="origin-search">Kota asal</label>
    <input id="origin-search" role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls="origin-options" aria-activedescendant={active>=0&&open?"origin-option-"+matches[active]?.id:undefined}
      placeholder="Ketik nama kota atau kabupaten" autoComplete="off" value={query} required
      onFocus={()=>{if(!selected)setOpen(true);}} onKeyDown={keyDown}
      onChange={e=>{setQuery(e.target.value);onChange("");setOpen(true);setActive(-1);}} />
    {open&&<div role="listbox" id="origin-options" className="rg-city-list">
      {matches.map((city,i)=><button type="button" role="option" aria-selected={value===city.id} id={"origin-option-"+city.id} key={city.id} className={i===active?"rg-city-active":""}
        onMouseDown={e=>e.preventDefault()} onClick={()=>choose(city)}>{city.name}<span>{city.province}</span></button>)}
      {!matches.length&&<p>Kota tidak ditemukan. Coba kata kunci lain.</p>}
    </div>}
    <span className="rg-help">{selected?"Kota asal dipilih.":"Pilih salah satu dari daftar yang muncul."}</span>
  </div>
}
function compressProfile(file:File):Promise<Blob>{
  return new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(file);const image=new window.Image();
    image.onload=()=>{try{
      const scale=Math.min(1,1100/Math.max(image.width,image.height));
      const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
      const ctx=canvas.getContext("2d");if(!ctx)throw Error("Gambar tidak dapat diproses.");
      ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
      canvas.toBlob(blob=>blob?resolve(blob):reject(Error("Foto tidak dapat diproses.")),"image/jpeg",0.88);
    }catch(e){reject(e);}finally{URL.revokeObjectURL(url);}};
    image.onerror=()=>{URL.revokeObjectURL(url);reject(Error("Foto tidak dapat dibaca. Gunakan JPG, PNG, atau WEBP."));};
    image.src=url;
  });
}
export default function RegistrationForm({cities,open,unavailable,endpoint,apiKey}:{cities:City[];open:boolean;unavailable:boolean;endpoint:string;apiKey:string}){
  const [step,setStep]=useState(0);const [data,setData]=useState<Fields>(initial);
  const [profile,setProfile]=useState<File|null>(null);const [proof,setProof]=useState<File|null>(null);
  const [preview,setPreview]=useState("");const [consentData,setConsentData]=useState(false);const [consentPublic,setConsentPublic]=useState(false);
  const [error,setError]=useState("");const [saving,setSaving]=useState(false);const [code,setCode]=useState("");
  const trap=useRef<HTMLInputElement>(null);const scroller=useRef<HTMLElement>(null);
  useEffect(()=>{scroller.current?.scrollTo({top:0,behavior:"instant"});},[step,code]);
  useEffect(()=>{if(!profile){setPreview("");return;}const url=URL.createObjectURL(profile);setPreview(url);return()=>URL.revokeObjectURL(url);},[profile]);
  function field<K extends keyof Fields>(key:K,value:Fields[K]){setData(prev=>({...prev,[key]:value}));}
  function selectFile(e:ChangeEvent<HTMLInputElement>,kind:"profile"|"proof"){
    const f=e.target.files?.item(0);if(!f)return;
    if(!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>MAX_FILE||f.size===0){
      setError("Gunakan file JPG, PNG, atau WEBP maksimal 5 MB.");e.target.value="";return;
    }
    setError("");kind==="profile"?setProfile(f):setProof(f);
  }
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();setError("");
    if(step===0){
      if(data.full_name.trim().length<2){setError("Masukkan nama lengkap.");return;}
      if(!data.origin_city_id){setError("Pilih kota asal dari daftar.");return;}
      if(!/^@?[A-Za-z0-9._]{1,30}$/.test(data.instagram.trim())){setError("Masukkan username Instagram yang valid.");return;}
      let phone=data.whatsapp.replace(/[^0-9]/g,"");if(phone.startsWith("0"))phone="62"+phone.slice(1);
      if(!/^62[0-9]{7,13}$/.test(phone)){setError("Masukkan nomor WhatsApp Indonesia yang valid, mulai 08 atau +62.");return;}
      if(data.tiktok.trim()&&!/^@?[A-Za-z0-9._]{1,40}$/.test(data.tiktok.trim())){
        try{const u=new URL(data.tiktok.trim());if(u.protocol!=="https:"||!(u.hostname==="tiktok.com"||u.hostname.endsWith(".tiktok.com"))||u.pathname.length<=1)throw Error();}catch{setError("Masukkan username atau link profil TikTok yang valid.");return;}
      }
    }
    if(step===1&&(!data.destination||!data.duration)){setError("Pilih kota tujuan dan durasi tidak pulang.");return;}
    if(step===2&&(!data.condition.trim()||!data.quote.trim()||!data.story.trim())){setError("Lengkapi semua pertanyaan cerita.");return;}
    if(step<3){setStep(s=>s+1);return;}
    if(!open){setError("Pendaftaran belum dibuka.");return;}
    if(!profile||!proof||!consentData){setError("Lengkapi foto profil, bukti follow dan persetujuan data.");return;}
    if(saving)return;
    setSaving(true);
    try{
      const jpeg=await compressProfile(profile);
      const form=new FormData();
      Object.entries(data).forEach(([k,v])=>form.append(k,v.trim()));
      form.append("profile",jpeg,"profile.jpg");form.append("proof",proof,"proof");
      form.append("consent_data",String(consentData));form.append("consent_public",String(consentPublic));form.append("website",trap.current?.value||"");
      const response=await fetch(endpoint,{method:"POST",headers:{apikey:apiKey},body:form,credentials:"omit",signal:AbortSignal.timeout(45000)});
      const body=await response.json().catch(()=>({}));
      if(!response.ok||typeof body.registration_code!=="string")throw Error(body.error||"Pendaftaran belum berhasil. Coba lagi.");
      setCode(body.registration_code);setData(initial);setProfile(null);setProof(null);
    }catch(e){setError(e instanceof Error&&e.name==="TimeoutError"?"Koneksi terlalu lama. Coba lagi.":e instanceof Error?e.message:"Pendaftaran belum berhasil. Coba lagi.");}
    finally{setSaving(false);}
  }
  const fieldInput=(id:keyof Fields,label:string,options: {type?:string;placeholder?:string;maxLength:number;required?:boolean;autoComplete?:string})=><label className="rg-field" htmlFor={id}>{label}<input id={id} value={data[id]} onChange={e=>field(id,e.target.value)} type={options.type??"text"} placeholder={options.placeholder} maxLength={options.maxLength} required={options.required!==false} autoComplete={options.autoComplete} /></label>;
  const textarea=(id:"condition"|"quote"|"story",label:string,limit:number,placeholder:string,rows:number)=><label className="rg-field" htmlFor={id}>{label}<textarea id={id} rows={rows} required maxLength={limit} value={data[id]} onChange={e=>field(id,e.target.value)} placeholder={placeholder}/><span className="rg-counter">{data[id].length}/{limit} karakter</span></label>;
  return <main className="rg-page" ref={scroller}>
    <header className="rg-header"><Link href="/" className="rg-back" aria-label="Kembali ke halaman utama"><span aria-hidden="true">←</span><span>Kembali</span></Link><Image src="/moodik-logo.webp" width={700} height={395} alt="Moodik — Apa Kabarmu?" className="rg-logo" priority unoptimized/><span className="rg-header-spacer"/></header>
    <div className="rg-wrap">
      {code?<section className="rg-card rg-success">
        <div className="rg-success-mark" aria-hidden="true">✓</div><h1>Terima kasih sudah bercerita.</h1><p>Pendaftaranmu sudah kami terima.</p>
        <div className="rg-code"><span>Nomor registrasi</span><strong>{code}</strong></div><p>Simpan nomor ini. Tim Moodik akan meninjau kelengkapan pendaftaranmu. Registrasi bukan jaminan mendapatkan tiket mudik.</p>
        <Link className="rg-primary" href="/">Kembali ke halaman utama</Link>
      </section>:<>
        {(!open||unavailable)&&<p className="rg-status" role="status">{unavailable?"Formulir sementara tidak tersedia. Coba muat ulang halaman.":"Pendaftaran belum dibuka. Kamu bisa melihat dan mencoba mengisi formulirnya."}</p>}
        <nav className="rg-progress" aria-label="Tahapan pendaftaran">{steps.map((label,i)=><div key={label} className={i===step?"rg-current":i<step?"rg-complete":""} aria-current={i===step?"step":undefined}><span>{i<step?"✓":i+1}</span><small>{label}</small></div>)}</nav>
        <section className="rg-card"><div className="rg-intro"><p className="rg-step">Langkah {step+1} dari 4</p><h1>{headings[step]}</h1><p>{descriptions[step]}</p></div>
          <form onSubmit={submit} className="rg-form">
            {step===0&&<>
              {fieldInput("full_name","Nama lengkap",{placeholder:"Nama lengkap kamu",maxLength:120,autoComplete:"name"})}
              <CityPicker cities={cities} value={data.origin_city_id} onChange={id=>field("origin_city_id",id)}/>
              <div className="rg-grid">{fieldInput("email","Email",{type:"email",placeholder:"nama@email.com",maxLength:254,autoComplete:"email"})}{fieldInput("whatsapp","Nomor WhatsApp",{type:"tel",placeholder:"08xxxxxxxxxx",maxLength:32,autoComplete:"tel"})}</div>
              <div className="rg-grid">{fieldInput("instagram","Username Instagram",{placeholder:"@username",maxLength:30})}{fieldInput("tiktok","Username / link profil TikTok (opsional)",{placeholder:"@username atau link profil",maxLength:200,required:false})}</div>
            </>}
            {step===1&&<>
              <fieldset className="rg-options"><legend>Kota tujuan</legend>{destinationOptions.map(city=><label key={city} className={data.destination===city?"rg-option selected":"rg-option"}><input type="radio" name="destination" value={city} checked={data.destination===city} onChange={()=>field("destination",city)} required/><span>{city}</span></label>)}</fieldset>
              <fieldset className="rg-options"><legend>Sudah berapa lama kamu tidak pulang?</legend>{durationOptions.map(option=><label key={option.value} className={data.duration===option.value?"rg-option selected":"rg-option"}><input type="radio" name="duration" value={option.value} checked={data.duration===option.value} onChange={()=>field("duration",option.value)} required/><span>{option.label}</span></label>)}</fieldset>
            </>}
            {step===2&&<>
              {textarea("condition","Bagaimana kabarmu akhir-akhir ini?",300,"Ceritakan sedikit tentang kabarmu...",3)}
              {textarea("quote","Dalam satu kalimat, apa alasanmu ingin pulang?",100,"Contoh: Ibu masih menyisakan kursi di meja makan.",2)}
              {textarea("story","Ceritakan kenapa kamu ingin pulang.",1000,"Tulis cerita pulangmu di sini...",5)}
              <p className="rg-help">Hindari menuliskan nomor telepon, alamat, atau informasi pribadi orang lain di dalam cerita.</p>
            </>}
            {step===3&&<>
              <div className="rg-field"><span>Foto profil</span><label className="rg-upload">{preview?<img className="rg-photo-preview" src={preview} alt="Preview foto profil"/>:<span className="rg-upload-icon" aria-hidden="true">＋</span>}<strong>{profile?profile.name:"Pilih foto profil"}</strong><small>JPG, PNG, WEBP · maks. 5 MB</small><input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>selectFile(e,"profile")}/></label></div>
              <div className="rg-field"><span>Bukti follow Instagram Kacamatamoo</span><p className="rg-help">Upload screenshot yang menunjukkan kamu telah mengikuti @kacamatamoo.</p><label className="rg-upload"><span className="rg-upload-icon" aria-hidden="true">↑</span><strong>{proof?proof.name:"Pilih screenshot bukti follow"}</strong><small>JPG, PNG, WEBP · maks. 5 MB</small><input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>selectFile(e,"proof")}/></label></div>
              <div className="rg-consents"><label><input type="checkbox" required checked={consentData} onChange={e=>setConsentData(e.target.checked)}/><span>Saya menyatakan data yang diberikan benar dan mengizinkan tim Moodik menggunakannya untuk verifikasi, seleksi, serta komunikasi terkait program ini.</span></label>
              <label><input type="checkbox" checked={consentPublic} onChange={e=>setConsentPublic(e.target.checked)}/><span>Saya mengizinkan nama lengkap, foto profil, kota tujuan, durasi tidak pulang, dan cerita saya dipublikasikan setelah moderasi. <small>(Opsional)</small></span></label>
              <p className="rg-help">WhatsApp, email, media sosial, kota asal, kabar pribadi, dan screenshot hanya digunakan oleh tim internal. Untuk penarikan persetujuan atau koreksi data, hubungi tim Kacamatamoo melalui kanal resmi.</p></div>
              <div aria-hidden="true" className="rg-trap"><label>Website<input ref={trap} tabIndex={-1} autoComplete="off"/></label></div>
            </>}
            {error&&<p className="rg-error" role="alert">{error}</p>}
            <div className="rg-actions">{step>0&&<button type="button" className="rg-secondary" disabled={saving} onClick={()=>{setError("");setStep(s=>s-1);}}>Kembali</button>}{step===0&&<Link href="/" className="rg-secondary">Batal</Link>}
              <button type="submit" className="rg-primary" disabled={saving||(step===3&&!open)||unavailable}>{saving?"Mengirim...":step===3?(open?"Kirim pendaftaran":"Pendaftaran belum dibuka"):"Lanjutkan"}</button></div>
          </form>
        </section>
      </>}
    </div>
  </main>;
}
