import type { Metadata } from "next";
import { createPublicClient } from "@/lib/supabase/public";
import { getSupabaseConfig } from "@/lib/supabase/config";
import RegistrationForm from "./RegistrationForm";
import "./registration.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {title:"Pendaftaran Moodik 2027",description:"Ceritakan alasanmu ingin pulang bersama Moodik."};
export default async function RegistrationPage(){
  const client=createPublicClient();
  const [cities,setting]=await Promise.all([
    client.from("registration_cities").select("id,name,province").order("name"),
    client.from("registration_settings").select("registration_open").eq("id",1).single(),
  ]);
  const {url,key}=getSupabaseConfig();
  return <RegistrationForm cities={cities.data??[]} open={setting.data?.registration_open===true && !cities.error}
    unavailable={!!cities.error||!!setting.error} endpoint={url+"/functions/v1/moodik-register"} apiKey={key}/>;
}
