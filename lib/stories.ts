import type { Story } from "@/types/story";

// Data fiktif: [nama, tujuan, pesan singkat, cerita]
const rows: [string, string, string, string][] = [
  ["Sekar", "Yogyakarta", "Ibu masih menyisakan kursi di meja makan.", "Sudah dua Lebaran aku cuma hadir lewat layar ponsel. Tahun ini aku mau bantu Ibu mengupas bawang lagi."],
  ["Bima", "Madiun", "Mau lihat Bapak panen sekali lagi.", "Bapak bilang tidak perlu pulang kalau repot. Tapi beliau selalu tanya tanggal liburku."],
  ["Laras", "Solo", "Adikku sudah lebih tinggi dariku.", "Waktu aku merantau, dia masih minta diantar sekolah. Aku ingin kenal dia lagi."],
  ["Raka", "Semarang", "Rindu angkringan dan teman lama.", "Kami dulu berlima. Janjinya, setahun sekali harus lengkap."],
  ["Ayu", "Purwokerto", "Nenek menunggu di teras tiap sore.", "Kata Ibu, Nenek hafal jam bus dari Jakarta. Aku mau turun dari salah satunya."],
  ["Dimas", "Surabaya", "Anakku ingin dijemput ayahnya.", "Selama ini aku ayah di video call. Kali ini aku mau menggendongnya langsung."],
  ["Nadia", "Cirebon", "Ziarah ke makam Ayah.", "Aku belum sempat cerita bahwa aku sudah dapat kerja tetap."],
  ["Galih", "Wonogiri", "Pulang biar bisa berangkat lagi.", "Setiap dari rumah, rasanya seperti mengisi ulang tenaga."],
];

const stories: Story[] = rows.map(([name, destination, message, story], i) => ({
  id: `MDK-${String(i + 1).padStart(3, "0")}`,
  name, destination, message, story, photoUrl: null,
}));

/** Ganti isi fungsi ini dengan query Supabase nanti; komponen tidak perlu diubah. */
export async function getStories(): Promise<Story[]> {
  return stories;
}
