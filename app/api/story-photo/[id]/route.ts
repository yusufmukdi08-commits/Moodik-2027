import { createPublicClient } from "@/lib/supabase/public";
export const dynamic="force-dynamic";
export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  if(!/^MDK-[0-9]{3,12}$/.test(id))return new Response(null,{status:404});
  const client=createPublicClient();
  const story=await client.from("stories").select("profile_path").eq("id",id).eq("published",true).maybeSingle();
  if(story.error||!story.data?.profile_path)return new Response(null,{status:404});
  const file=await client.storage.from("moodik-registration-files").download(story.data.profile_path);
  if(file.error||!file.data)return new Response(null,{status:404});
  return new Response(file.data,{headers:{"Content-Type":"image/jpeg","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
