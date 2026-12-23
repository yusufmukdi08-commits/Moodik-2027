import { createAdminClient, adminMembership } from "@/lib/supabase/server";
export const dynamic="force-dynamic";
export async function GET(_request:Request,{params}:{params:Promise<{id:string;kind:string}>}){
  const {id,kind}=await params;
  if(!/^[0-9a-f-]{36}$/i.test(id)||!["profile","proof"].includes(kind))return new Response(null,{status:404});
  const client=await createAdminClient();const {data:{user}}=await client.auth.getUser();
  if(!user||!await adminMembership(client,user.id))return new Response(null,{status:403});
  const row=await client.from("registrations").select("profile_path,proof_path").eq("id",id).maybeSingle();
  if(row.error||!row.data)return new Response(null,{status:404});
  const path=kind==="profile"?row.data.profile_path:row.data.proof_path;
  const file=await client.storage.from("moodik-registration-files").download(path);
  if(file.error||!file.data)return new Response(null,{status:404});
  const mime=String(path).endsWith(".png")?"image/png":String(path).endsWith(".webp")?"image/webp":"image/jpeg";
  return new Response(file.data,{headers:{"Content-Type":mime,"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
}
