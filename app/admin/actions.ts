"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminMembership, createAdminClient } from "@/lib/supabase/server";

const text = (form: FormData, field: string) => String(form.get(field) ?? "").trim();
const notice = (code: string) => redirect("/admin?notice=" + encodeURIComponent(code));

export async function login(form: FormData) {
  const email = text(form, "email");
  const password = String(form.get("password") ?? "");
  if (!email || !password || email.length > 254 || password.length > 1024) notice("login-failed");
  const client = await createAdminClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.user) notice("login-failed");
  if (!await adminMembership(client, data.user!.id)) {
    await client.auth.signOut({ scope: "local" });
    notice("not-admin");
  }
  redirect("/admin");
}

export async function logout() {
  const client = await createAdminClient();
  await client.auth.signOut({ scope: "local" });
  redirect("/admin");
}

async function authorized() {
  const client = await createAdminClient();
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user || !await adminMembership(client, user.id)) redirect("/admin?notice=not-admin");
  return client;
}

export async function saveStory(form: FormData) {
  const client = await authorized();
  const operation = text(form, "operation");
  const id = text(form, "id");
  const name = text(form, "name");
  const destination = text(form, "destination");
  const message = text(form, "message");
  const story = text(form, "story");
  const sort_order = Number(text(form, "sort_order"));
  const published = form.get("published") === "on";
  const is_demo = form.get("is_demo") === "on";
  const fail = (code: string) => redirect("/admin?notice=" + code + "&edit=" + encodeURIComponent(operation === "new" ? "new" : id));
  if (!/^MDK-\d{3,12}$/.test(id) || !name || name.length > 120 || !destination || destination.length > 120 ||
      !message || message.length > 250 || !story || story.length > 3000 ||
      !Number.isInteger(sort_order) || sort_order < 0 || sort_order > 1000000000) fail("invalid-story");
  const values = { name, destination, message, story, sort_order, published, is_demo };
  if (operation === "new") {
    if (!/^MDK-\d{3,5}$/.test(id)) fail("invalid-story");
    const { error } = await client.from("stories").insert({ id, ...values });
    if (error) fail(error.code === "23505" ? "id-exists" : "save-failed");
  } else if (operation === "edit") {
    const { data, error } = await client.from("stories").update(values).eq("id", id).select("id").maybeSingle();
    if (error || !data) fail("save-failed");
  } else fail("invalid-story");
  revalidatePath("/");
  revalidatePath("/admin");
  notice("saved");
}

export async function toggleStory(form: FormData) {
  const client = await authorized();
  const id = text(form, "id");
  if (!/^MDK-\d{3,12}$/.test(id)) notice("invalid-story");
  const published = text(form, "published") === "true";
  const { data, error } = await client.from("stories").update({ published }).eq("id", id).select("id").maybeSingle();
  if (error || !data) notice("save-failed");
  revalidatePath("/");
  revalidatePath("/admin");
  notice(published ? "published" : "hidden");
}
