-- Existing fictional examples, not actual applicants.
insert into public.stories (id, name, destination, message, story, photo_url, sort_order, published, is_demo) values
  ('MDK-001', 'Sekar', 'Yogyakarta', 'Ibu masih menyisakan kursi di meja makan.', 'Sudah dua Lebaran aku cuma hadir lewat layar ponsel. Tahun ini aku mau bantu Ibu mengupas bawang lagi.', null, 1, true, true),
  ('MDK-002', 'Bima', 'Madiun', 'Mau lihat Bapak panen sekali lagi.', 'Bapak bilang tidak perlu pulang kalau repot. Tapi beliau selalu tanya tanggal liburku.', null, 2, true, true),
  ('MDK-003', 'Laras', 'Solo', 'Adikku sudah lebih tinggi dariku.', 'Waktu aku merantau, dia masih minta diantar sekolah. Aku ingin kenal dia lagi.', null, 3, true, true),
  ('MDK-004', 'Raka', 'Semarang', 'Rindu angkringan dan teman lama.', 'Kami dulu berlima. Janjinya, setahun sekali harus lengkap.', null, 4, true, true),
  ('MDK-005', 'Ayu', 'Purwokerto', 'Nenek menunggu di teras tiap sore.', 'Kata Ibu, Nenek hafal jam bus dari Jakarta. Aku mau turun dari salah satunya.', null, 5, true, true),
  ('MDK-006', 'Dimas', 'Surabaya', 'Anakku ingin dijemput ayahnya.', 'Selama ini aku ayah di video call. Kali ini aku mau menggendongnya langsung.', null, 6, true, true),
  ('MDK-007', 'Nadia', 'Cirebon', 'Ziarah ke makam Ayah.', 'Aku belum sempat cerita bahwa aku sudah dapat kerja tetap.', null, 7, true, true),
  ('MDK-008', 'Galih', 'Wonogiri', 'Pulang biar bisa berangkat lagi.', 'Setiap dari rumah, rasanya seperti mengisi ulang tenaga.', null, 8, true, true)
on conflict (id) do nothing;
