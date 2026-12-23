"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminMembership, createAdminClient } from "@/lib/supabase/server";
async function admin(){
  const client=await createAdminClient();
  const {data:{user}}=await client.auth.getUser();
  if(!user||!await adminMembership(client,user.id))redirect("/admin?notice=not-admin");
  return client;
}
function idFrom(form:FormData){
  const id=String(form.get("id")||"");
  if(!/^[0-9a-f-]{36}$/i.test(id))redirect("/admin/pendaftar?notice=invalid");
  return id;
}
function finish(id:string,notice:string){
  revalidatePath("/");revalidatePath("/daftar");revalidatePath("/admin");revalidatePath("/admin/pendaftar");
  redirect("/admin/pendaftar?"+new URLSearchParams({id,notice}));
}
export async function setOpen(form:FormData){
  const client=await admin();const open=String(form.get("open"))==="true";
  const r=await client.from("registration_settings").update({registration_open:open}).eq("id",1).select("registration_open").single();
  finish("",r.error?"failed":open?"opened":"closed");
}
export async function setReview(form:FormData){
  const client=await admin();const id=idFrom(form);const review=String(form.get("review_status"));
  if(!["pending","verified","rejected"].includes(review))finish(id,"invalid");
  const r=await client.from("registrations").update({review_status:review}).eq("id",id).select("id").maybeSingle();
  finish(id,r.error||!r.data?"failed":"saved");
}
export async function setSelection(form:FormData){
  const client=await admin();const id=idFrom(form);const selected=String(form.get("selection_status"));
  if(!["pending","selected","not_selected"].includes(selected))finish(id,"invalid");
  const r=await client.from("registrations").update({selection_status:selected}).eq("id",id).select("id").maybeSingle();
  finish(id,r.error||!r.data?"failed":"saved");
}
export async function publishApplicant(form:FormData){
  const client=await admin();const id=idFrom(form);const publish=String(form.get("publish"))==="true";
  const r=await client.rpc("publish_registration",{p_id:id,p_publish:publish});
  finish(id,r.error?"publish-failed":publish?"published":"hidden");
}
