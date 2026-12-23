-- Admin managed registration, private applicant data, and consent-gated publication.
create table public.registration_cities (
  id text primary key check (id ~ '^[0-9]{4}$'),
  name text not null,
  province text not null
);
alter table public.registration_cities enable row level security;
revoke all on public.registration_cities from public, anon, authenticated;
grant select on public.registration_cities to anon, authenticated, service_role;
create policy "Public city directory" on public.registration_cities for select to anon, authenticated using (true);
insert into public.registration_cities(id,name,province) values
('1105','Kabupaten Aceh Barat','Aceh'),
('1112','Kabupaten Aceh Barat Daya','Aceh'),
('1106','Kabupaten Aceh Besar','Aceh'),
('1114','Kabupaten Aceh Jaya','Aceh'),
('1101','Kabupaten Aceh Selatan','Aceh'),
('1110','Kabupaten Aceh Singkil','Aceh'),
('1116','Kabupaten Aceh Tamiang','Aceh'),
('1104','Kabupaten Aceh Tengah','Aceh'),
('1102','Kabupaten Aceh Tenggara','Aceh'),
('1103','Kabupaten Aceh Timur','Aceh'),
('1108','Kabupaten Aceh Utara','Aceh'),
('3101','Kabupaten Administrasi Kepulauan Seribu','Daerah Khusus Ibukota Jakarta'),
('1306','Kabupaten Agam','Sumatera Barat'),
('5305','Kabupaten Alor','Nusa Tenggara Timur'),
('1209','Kabupaten Asahan','Sumatera Utara'),
('9304','Kabupaten Asmat','Papua Selatan'),
('5103','Kabupaten Badung','Bali'),
('6311','Kabupaten Balangan','Kalimantan Selatan'),
('3204','Kabupaten Bandung','Jawa Barat'),
('3217','Kabupaten Bandung Barat','Jawa Barat'),
('7201','Kabupaten Banggai','Sulawesi Tengah'),
('7207','Kabupaten Banggai Kepulauan','Sulawesi Tengah'),
('7211','Kabupaten Banggai Laut','Sulawesi Tengah'),
('1901','Kabupaten Bangka','Kepulauan Bangka Belitung'),
('1905','Kabupaten Bangka Barat','Kepulauan Bangka Belitung'),
('1903','Kabupaten Bangka Selatan','Kepulauan Bangka Belitung'),
('1904','Kabupaten Bangka Tengah','Kepulauan Bangka Belitung'),
('3526','Kabupaten Bangkalan','Jawa Timur'),
('5106','Kabupaten Bangli','Bali'),
('6303','Kabupaten Banjar','Kalimantan Selatan'),
('3304','Kabupaten Banjarnegara','Jawa Tengah'),
('7303','Kabupaten Bantaeng','Sulawesi Selatan'),
('3402','Kabupaten Bantul','Daerah Istimewa Yogyakarta'),
('1607','Kabupaten Banyuasin','Sumatera Selatan'),
('3302','Kabupaten Banyumas','Jawa Tengah'),
('3510','Kabupaten Banyuwangi','Jawa Timur'),
('6304','Kabupaten Barito Kuala','Kalimantan Selatan'),
('6204','Kabupaten Barito Selatan','Kalimantan Tengah'),
('6213','Kabupaten Barito Timur','Kalimantan Tengah'),
('6205','Kabupaten Barito Utara','Kalimantan Tengah'),
('7311','Kabupaten Barru','Sulawesi Selatan'),
('3325','Kabupaten Batang','Jawa Tengah'),
('1504','Kabupaten Batanghari','Jambi'),
('1219','Kabupaten Batu Bara','Sumatera Utara'),
('3216','Kabupaten Bekasi','Jawa Barat'),
('1902','Kabupaten Belitung','Kepulauan Bangka Belitung'),
('1906','Kabupaten Belitung Timur','Kepulauan Bangka Belitung'),
('5304','Kabupaten Belu','Nusa Tenggara Timur'),
('1117','Kabupaten Bener Meriah','Aceh'),
('1403','Kabupaten Bengkalis','Riau'),
('6107','Kabupaten Bengkayang','Kalimantan Barat'),
('1701','Kabupaten Bengkulu Selatan','Bengkulu'),
('1709','Kabupaten Bengkulu Tengah','Bengkulu'),
('1703','Kabupaten Bengkulu Utara','Bengkulu'),
('6403','Kabupaten Berau','Kalimantan Timur'),
('9106','Kabupaten Biak Numfor','Papua'),
('5206','Kabupaten Bima','Nusa Tenggara Barat'),
('2101','Kabupaten Bintan','Kepulauan Riau'),
('1111','Kabupaten Bireuen','Aceh'),
('3505','Kabupaten Blitar','Jawa Timur'),
('3316','Kabupaten Blora','Jawa Tengah'),
('7502','Kabupaten Boalemo','Gorontalo'),
('3201','Kabupaten Bogor','Jawa Barat'),
('3522','Kabupaten Bojonegoro','Jawa Timur'),
('7101','Kabupaten Bolaang Mongondow','Sulawesi Utara'),
('7111','Kabupaten Bolaang Mongondow Selatan','Sulawesi Utara'),
('7110','Kabupaten Bolaang Mongondow Timur','Sulawesi Utara'),
('7108','Kabupaten Bolaang Mongondow Utara','Sulawesi Utara'),
('7406','Kabupaten Bombana','Sulawesi Tenggara'),
('3511','Kabupaten Bondowoso','Jawa Timur'),
('7308','Kabupaten Bone','Sulawesi Selatan'),
('7503','Kabupaten Bone Bolango','Gorontalo'),
('9302','Kabupaten Boven Digoel','Papua Selatan'),
('3309','Kabupaten Boyolali','Jawa Tengah'),
('3329','Kabupaten Brebes','Jawa Tengah'),
('5108','Kabupaten Buleleng','Bali'),
('7302','Kabupaten Bulukumba','Sulawesi Selatan'),
('6501','Kabupaten Bulungan','Kalimantan Utara'),
('1508','Kabupaten Bungo','Jambi'),
('7205','Kabupaten Buol','Sulawesi Tengah'),
('8104','Kabupaten Buru','Maluku'),
('8109','Kabupaten Buru Selatan','Maluku'),
('7404','Kabupaten Buton','Sulawesi Tenggara'),
('7415','Kabupaten Buton Selatan','Sulawesi Tenggara'),
('7414','Kabupaten Buton Tengah','Sulawesi Tenggara'),
('7410','Kabupaten Buton Utara','Sulawesi Tenggara'),
('3207','Kabupaten Ciamis','Jawa Barat'),
('3203','Kabupaten Cianjur','Jawa Barat'),
('3301','Kabupaten Cilacap','Jawa Tengah'),
('3209','Kabupaten Cirebon','Jawa Barat'),
('1211','Kabupaten Dairi','Sumatera Utara'),
('9408','Kabupaten Deiyai','Papua Tengah'),
('1207','Kabupaten Deli Serdang','Sumatera Utara'),
('3321','Kabupaten Demak','Jawa Tengah'),
('1310','Kabupaten Dharmasraya','Sumatera Barat'),
('9406','Kabupaten Dogiyai','Papua Tengah'),
('5205','Kabupaten Dompu','Nusa Tenggara Barat'),
('7203','Kabupaten Donggala','Sulawesi Tengah'),
('1611','Kabupaten Empat Lawang','Sumatera Selatan'),
('5308','Kabupaten Ende','Nusa Tenggara Timur'),
('7316','Kabupaten Enrekang','Sulawesi Selatan'),
('9203','Kabupaten Fak Fak','Papua Barat'),
('5306','Kabupaten Flores Timur','Nusa Tenggara Timur'),
('3205','Kabupaten Garut','Jawa Barat'),
('1113','Kabupaten Gayo Lues','Aceh'),
('5104','Kabupaten Gianyar','Bali'),
('7501','Kabupaten Gorontalo','Gorontalo'),
('7505','Kabupaten Gorontalo Utara','Gorontalo'),
('7306','Kabupaten Gowa','Sulawesi Selatan'),
('3525','Kabupaten Gresik','Jawa Timur'),
('3315','Kabupaten Grobogan','Jawa Tengah'),
('6210','Kabupaten Gunung Mas','Kalimantan Tengah'),
('3403','Kabupaten Gunungkidul','Daerah Istimewa Yogyakarta'),
('8201','Kabupaten Halmahera Barat','Maluku Utara'),
('8204','Kabupaten Halmahera Selatan','Maluku Utara'),
('8202','Kabupaten Halmahera Tengah','Maluku Utara'),
('8206','Kabupaten Halmahera Timur','Maluku Utara'),
('8203','Kabupaten Halmahera Utara','Maluku Utara'),
('6306','Kabupaten Hulu Sungai Selatan','Kalimantan Selatan'),
('6307','Kabupaten Hulu Sungai Tengah','Kalimantan Selatan'),
('6308','Kabupaten Hulu Sungai Utara','Kalimantan Selatan'),
('1216','Kabupaten Humbang Hasundutan','Sumatera Utara'),
('1404','Kabupaten Indragiri Hilir','Riau'),
('1402','Kabupaten Indragiri Hulu','Riau'),
('3212','Kabupaten Indramayu','Jawa Barat'),
('9407','Kabupaten Intan Jaya','Papua Tengah'),
('9103','Kabupaten Jayapura','Papua'),
('9501','Kabupaten Jayawijaya','Papua Pegunungan'),
('3509','Kabupaten Jember','Jawa Timur'),
('5101','Kabupaten Jembrana','Bali'),
('7304','Kabupaten Jeneponto','Sulawesi Selatan'),
('3320','Kabupaten Jepara','Jawa Tengah'),
('3517','Kabupaten Jombang','Jawa Timur'),
('9208','Kabupaten Kaimana','Papua Barat'),
('1401','Kabupaten Kampar','Riau'),
('6203','Kabupaten Kapuas','Kalimantan Tengah'),
('6106','Kabupaten Kapuas Hulu','Kalimantan Barat'),
('3313','Kabupaten Karanganyar','Jawa Tengah'),
('5107','Kabupaten Karangasem','Bali'),
('3215','Kabupaten Karawang','Jawa Barat'),
('2102','Kabupaten Karimun','Kepulauan Riau'),
('1206','Kabupaten Karo','Sumatera Utara'),
('6206','Kabupaten Katingan','Kalimantan Tengah'),
('1704','Kabupaten Kaur','Bengkulu'),
('6111','Kabupaten Kayong Utara','Kalimantan Barat'),
('3305','Kabupaten Kebumen','Jawa Tengah'),
('3506','Kabupaten Kediri','Jawa Timur'),
('9111','Kabupaten Keerom','Papua'),
('3324','Kabupaten Kendal','Jawa Tengah'),
('7109','Kabupaten Kep. Siau Tagulandang Biaro','Sulawesi Utara'),
('1708','Kabupaten Kepahiang','Bengkulu'),
('2105','Kabupaten Kepulauan Anambas','Kepulauan Riau'),
('8107','Kabupaten Kepulauan Aru','Maluku'),
('1309','Kabupaten Kepulauan Mentawai','Sumatera Barat'),
('1410','Kabupaten Kepulauan Meranti','Riau'),
('7103','Kabupaten Kepulauan Sangihe','Sulawesi Utara'),
('7301','Kabupaten Kepulauan Selayar','Sulawesi Selatan'),
('8205','Kabupaten Kepulauan Sula','Maluku Utara'),
('7104','Kabupaten Kepulauan Talaud','Sulawesi Utara'),
('8103','Kabupaten Kepulauan Tanimbar','Maluku'),
('9105','Kabupaten Kepulauan Yapen','Papua'),
('1501','Kabupaten Kerinci','Jambi'),
('6104','Kabupaten Ketapang','Kalimantan Barat'),
('3310','Kabupaten Klaten','Jawa Tengah'),
('5105','Kabupaten Klungkung','Bali'),
('7401','Kabupaten Kolaka','Sulawesi Tenggara'),
('7411','Kabupaten Kolaka Timur','Sulawesi Tenggara'),
('7408','Kabupaten Kolaka Utara','Sulawesi Tenggara'),
('7402','Kabupaten Konawe','Sulawesi Tenggara'),
('7412','Kabupaten Konawe Kepulauan','Sulawesi Tenggara'),
('7405','Kabupaten Konawe Selatan','Sulawesi Tenggara'),
('7409','Kabupaten Konawe Utara','Sulawesi Tenggara'),
('6302','Kabupaten Kotabaru','Kalimantan Selatan'),
('6201','Kabupaten Kotawaringin Barat','Kalimantan Tengah'),
('6202','Kabupaten Kotawaringin Timur','Kalimantan Tengah'),
('1409','Kabupaten Kuantan Singingi','Riau'),
('6112','Kabupaten Kubu Raya','Kalimantan Barat'),
('3319','Kabupaten Kudus','Jawa Tengah'),
('3401','Kabupaten Kulon Progo','Daerah Istimewa Yogyakarta'),
('3208','Kabupaten Kuningan','Jawa Barat'),
('5301','Kabupaten Kupang','Nusa Tenggara Timur'),
('6407','Kabupaten Kutai Barat','Kalimantan Timur'),
('6402','Kabupaten Kutai Kartanegara','Kalimantan Timur'),
('6408','Kabupaten Kutai Timur','Kalimantan Timur'),
('1210','Kabupaten Labuhanbatu','Sumatera Utara'),
('1222','Kabupaten Labuhanbatu Selatan','Sumatera Utara'),
('1223','Kabupaten Labuhanbatu Utara','Sumatera Utara'),
('1604','Kabupaten Lahat','Sumatera Selatan'),
('6209','Kabupaten Lamandau','Kalimantan Tengah'),
('3524','Kabupaten Lamongan','Jawa Timur'),
('1804','Kabupaten Lampung Barat','Lampung'),
('1801','Kabupaten Lampung Selatan','Lampung'),
('1802','Kabupaten Lampung Tengah','Lampung'),
('1807','Kabupaten Lampung Timur','Lampung'),
('1803','Kabupaten Lampung Utara','Lampung'),
('6108','Kabupaten Landak','Kalimantan Barat'),
('1205','Kabupaten Langkat','Sumatera Utara'),
('9507','Kabupaten Lanny Jaya','Papua Pegunungan'),
('3602','Kabupaten Lebak','Banten'),
('1707','Kabupaten Lebong','Bengkulu'),
('5313','Kabupaten Lembata','Nusa Tenggara Timur'),
('1307','Kabupaten Lima Puluh Kota','Sumatera Barat'),
('2104','Kabupaten Lingga','Kepulauan Riau'),
('5201','Kabupaten Lombok Barat','Nusa Tenggara Barat'),
('5202','Kabupaten Lombok Tengah','Nusa Tenggara Barat'),
('5203','Kabupaten Lombok Timur','Nusa Tenggara Barat'),
('5208','Kabupaten Lombok Utara','Nusa Tenggara Barat'),
('3508','Kabupaten Lumajang','Jawa Timur'),
('7317','Kabupaten Luwu','Sulawesi Selatan'),
('7324','Kabupaten Luwu Timur','Sulawesi Selatan'),
('7322','Kabupaten Luwu Utara','Sulawesi Selatan'),
('3519','Kabupaten Madiun','Jawa Timur'),
('3308','Kabupaten Magelang','Jawa Tengah'),
('3520','Kabupaten Magetan','Jawa Timur'),
('6411','Kabupaten Mahakam Ulu','Kalimantan Timur'),
('3210','Kabupaten Majalengka','Jawa Barat'),
('7605','Kabupaten Majene','Sulawesi Barat'),
('5321','Kabupaten Malaka','Nusa Tenggara Timur'),
('3507','Kabupaten Malang','Jawa Timur'),
('6502','Kabupaten Malinau','Kalimantan Utara'),
('8108','Kabupaten Maluku Barat Daya','Maluku'),
('8101','Kabupaten Maluku Tengah','Maluku'),
('8102','Kabupaten Maluku Tenggara','Maluku'),
('7603','Kabupaten Mamasa','Sulawesi Barat'),
('9120','Kabupaten Mamberamo Raya','Papua'),
('9505','Kabupaten Mamberamo Tengah','Papua Pegunungan'),
('7602','Kabupaten Mamuju','Sulawesi Barat'),
('7606','Kabupaten Mamuju Tengah','Sulawesi Barat'),
('1213','Kabupaten Mandailing Natal','Sumatera Utara'),
('5310','Kabupaten Manggarai','Nusa Tenggara Timur'),
('5315','Kabupaten Manggarai Barat','Nusa Tenggara Timur'),
('5319','Kabupaten Manggarai Timur','Nusa Tenggara Timur'),
('9202','Kabupaten Manokwari','Papua Barat'),
('9211','Kabupaten Manokwari Selatan','Papua Barat'),
('9303','Kabupaten Mappi','Papua Selatan'),
('7309','Kabupaten Maros','Sulawesi Selatan'),
('9605','Kabupaten Maybrat','Papua Barat Daya'),
('6110','Kabupaten Melawi','Kalimantan Barat'),
('6102','Kabupaten Mempawah','Kalimantan Barat'),
('1502','Kabupaten Merangin','Jambi'),
('9301','Kabupaten Merauke','Papua Selatan'),
('1811','Kabupaten Mesuji','Lampung'),
('9404','Kabupaten Mimika','Papua Tengah'),
('7102','Kabupaten Minahasa','Sulawesi Utara'),
('7105','Kabupaten Minahasa Selatan','Sulawesi Utara'),
('7107','Kabupaten Minahasa Tenggara','Sulawesi Utara'),
('7106','Kabupaten Minahasa Utara','Sulawesi Utara'),
('3516','Kabupaten Mojokerto','Jawa Timur'),
('7206','Kabupaten Morowali','Sulawesi Tengah'),
('7212','Kabupaten Morowali Utara','Sulawesi Tengah'),
('1603','Kabupaten Muara Enim','Sumatera Selatan'),
('1505','Kabupaten Muaro Jambi','Jambi'),
('1706','Kabupaten Mukomuko','Bengkulu'),
('7403','Kabupaten Muna','Sulawesi Tenggara'),
('7413','Kabupaten Muna Barat','Sulawesi Tenggara'),
('6212','Kabupaten Murung Raya','Kalimantan Tengah'),
('1606','Kabupaten Musi Banyuasin','Sumatera Selatan'),
('1605','Kabupaten Musi Rawas','Sumatera Selatan'),
('1613','Kabupaten Musi Rawas Utara','Sumatera Selatan'),
('9401','Kabupaten Nabire','Papua Tengah'),
('1115','Kabupaten Nagan Raya','Aceh'),
('5316','Kabupaten Nagekeo','Nusa Tenggara Timur'),
('2103','Kabupaten Natuna','Kepulauan Riau'),
('9508','Kabupaten Nduga','Papua Pegunungan'),
('5309','Kabupaten Ngada','Nusa Tenggara Timur'),
('3518','Kabupaten Nganjuk','Jawa Timur'),
('3521','Kabupaten Ngawi','Jawa Timur'),
('1204','Kabupaten Nias','Sumatera Utara'),
('1225','Kabupaten Nias Barat','Sumatera Utara'),
('1214','Kabupaten Nias Selatan','Sumatera Utara'),
('1224','Kabupaten Nias Utara','Sumatera Utara'),
('6503','Kabupaten Nunukan','Kalimantan Utara'),
('1610','Kabupaten Ogan Ilir','Sumatera Selatan'),
('1602','Kabupaten Ogan Komering Ilir','Sumatera Selatan'),
('1601','Kabupaten Ogan Komering Ulu','Sumatera Selatan'),
('1609','Kabupaten Ogan Komering Ulu Selatan','Sumatera Selatan'),
('1608','Kabupaten Ogan Komering Ulu Timur','Sumatera Selatan'),
('3501','Kabupaten Pacitan','Jawa Timur'),
('1221','Kabupaten Padang Lawas','Sumatera Utara'),
('1220','Kabupaten Padang Lawas Utara','Sumatera Utara'),
('1305','Kabupaten Padang Pariaman','Sumatera Barat'),
('1215','Kabupaten Pakpak Bharat','Sumatera Utara'),
('3528','Kabupaten Pamekasan','Jawa Timur'),
('3601','Kabupaten Pandeglang','Banten'),
('3218','Kabupaten Pangandaran','Jawa Barat'),
('7310','Kabupaten Pangkajene dan Kepulauan','Sulawesi Selatan'),
('9403','Kabupaten Paniai','Papua Tengah'),
('7208','Kabupaten Parigi Moutong','Sulawesi Tengah'),
('1308','Kabupaten Pasaman','Sumatera Barat'),
('1312','Kabupaten Pasaman Barat','Sumatera Barat'),
('7601','Kabupaten Pasangkayu','Sulawesi Barat'),
('6401','Kabupaten Paser','Kalimantan Timur'),
('3514','Kabupaten Pasuruan','Jawa Timur'),
('3318','Kabupaten Pati','Jawa Tengah'),
('9212','Kabupaten Pegunungan Arfak','Papua Barat'),
('9502','Kabupaten Pegunungan Bintang','Papua Pegunungan'),
('3326','Kabupaten Pekalongan','Jawa Tengah'),
('1405','Kabupaten Pelalawan','Riau'),
('3327','Kabupaten Pemalang','Jawa Tengah'),
('6409','Kabupaten Penajam Paser Utara','Kalimantan Timur'),
('1612','Kabupaten Penukal Abab Lematang Ilir','Sumatera Selatan'),
('1809','Kabupaten Pesawaran','Lampung'),
('1813','Kabupaten Pesisir Barat','Lampung'),
('1301','Kabupaten Pesisir Selatan','Sumatera Barat'),
('1107','Kabupaten Pidie','Aceh'),
('1118','Kabupaten Pidie Jaya','Aceh'),
('7315','Kabupaten Pinrang','Sulawesi Selatan'),
('7504','Kabupaten Pohuwato','Gorontalo'),
('7604','Kabupaten Polewali Mandar','Sulawesi Barat'),
('3502','Kabupaten Ponorogo','Jawa Timur'),
('7202','Kabupaten Poso','Sulawesi Tengah'),
('1810','Kabupaten Pringsewu','Lampung'),
('3513','Kabupaten Probolinggo','Jawa Timur'),
('6211','Kabupaten Pulang Pisau','Kalimantan Tengah'),
('8207','Kabupaten Pulau Morotai','Maluku Utara'),
('8208','Kabupaten Pulau Taliabu','Maluku Utara'),
('9405','Kabupaten Puncak','Papua Tengah'),
('9402','Kabupaten Puncak Jaya','Papua Tengah'),
('3303','Kabupaten Purbalingga','Jawa Tengah'),
('3214','Kabupaten Purwakarta','Jawa Barat'),
('3306','Kabupaten Purworejo','Jawa Tengah'),
('9603','Kabupaten Raja Ampat','Papua Barat Daya'),
('1702','Kabupaten Rejang Lebong','Bengkulu'),
('3317','Kabupaten Rembang','Jawa Tengah'),
('1407','Kabupaten Rokan Hilir','Riau'),
('1406','Kabupaten Rokan Hulu','Riau'),
('5314','Kabupaten Rote Ndao','Nusa Tenggara Timur'),
('5320','Kabupaten Sabu Raijua','Nusa Tenggara Timur'),
('6101','Kabupaten Sambas','Kalimantan Barat'),
('1217','Kabupaten Samosir','Sumatera Utara'),
('3527','Kabupaten Sampang','Jawa Timur'),
('6103','Kabupaten Sanggau','Kalimantan Barat'),
('9110','Kabupaten Sarmi','Papua'),
('1503','Kabupaten Sarolangun','Jambi'),
('6109','Kabupaten Sekadau','Kalimantan Barat'),
('1705','Kabupaten Seluma','Bengkulu'),
('3322','Kabupaten Semarang','Jawa Tengah'),
('8106','Kabupaten Seram Bagian Barat','Maluku'),
('8105','Kabupaten Seram Bagian Timur','Maluku'),
('3604','Kabupaten Serang','Banten'),
('1218','Kabupaten Serdang Bedagai','Sumatera Utara'),
('6207','Kabupaten Seruyan','Kalimantan Tengah'),
('1408','Kabupaten Siak','Riau'),
('7314','Kabupaten Sidenreng Rappang','Sulawesi Selatan'),
('3515','Kabupaten Sidoarjo','Jawa Timur'),
('7210','Kabupaten Sigi','Sulawesi Tengah'),
('1303','Kabupaten Sijunjung','Sumatera Barat'),
('5307','Kabupaten Sikka','Nusa Tenggara Timur'),
('1208','Kabupaten Simalungun','Sumatera Utara'),
('1109','Kabupaten Simeulue','Aceh'),
('7307','Kabupaten Sinjai','Sulawesi Selatan'),
('6105','Kabupaten Sintang','Kalimantan Barat'),
('3512','Kabupaten Situbondo','Jawa Timur'),
('3404','Kabupaten Sleman','Daerah Istimewa Yogyakarta'),
('1302','Kabupaten Solok','Sumatera Barat'),
('1311','Kabupaten Solok Selatan','Sumatera Barat'),
('7312','Kabupaten Soppeng','Sulawesi Selatan'),
('9601','Kabupaten Sorong','Papua Barat Daya'),
('9602','Kabupaten Sorong Selatan','Papua Barat Daya'),
('3314','Kabupaten Sragen','Jawa Tengah'),
('3213','Kabupaten Subang','Jawa Barat'),
('3202','Kabupaten Sukabumi','Jawa Barat'),
('6208','Kabupaten Sukamara','Kalimantan Tengah'),
('3311','Kabupaten Sukoharjo','Jawa Tengah'),
('5312','Kabupaten Sumba Barat','Nusa Tenggara Timur'),
('5318','Kabupaten Sumba Barat Daya','Nusa Tenggara Timur'),
('5317','Kabupaten Sumba Tengah','Nusa Tenggara Timur'),
('5311','Kabupaten Sumba Timur','Nusa Tenggara Timur'),
('5204','Kabupaten Sumbawa','Nusa Tenggara Barat'),
('5207','Kabupaten Sumbawa Barat','Nusa Tenggara Barat'),
('3211','Kabupaten Sumedang','Jawa Barat'),
('3529','Kabupaten Sumenep','Jawa Timur'),
('9119','Kabupaten Supiori','Papua'),
('6309','Kabupaten Tabalong','Kalimantan Selatan'),
('5102','Kabupaten Tabanan','Bali'),
('7305','Kabupaten Takalar','Sulawesi Selatan'),
('9604','Kabupaten Tambrauw','Papua Barat Daya'),
('6504','Kabupaten Tana Tidung','Kalimantan Utara'),
('7318','Kabupaten Tana Toraja','Sulawesi Selatan'),
('6310','Kabupaten Tanah Bumbu','Kalimantan Selatan'),
('1304','Kabupaten Tanah Datar','Sumatera Barat'),
('6301','Kabupaten Tanah Laut','Kalimantan Selatan'),
('3603','Kabupaten Tangerang','Banten'),
('1806','Kabupaten Tanggamus','Lampung'),
('1506','Kabupaten Tanjung Jabung Barat','Jambi'),
('1507','Kabupaten Tanjung Jabung Timur','Jambi'),
('1203','Kabupaten Tapanuli Selatan','Sumatera Utara'),
('1201','Kabupaten Tapanuli Tengah','Sumatera Utara'),
('1202','Kabupaten Tapanuli Utara','Sumatera Utara'),
('6305','Kabupaten Tapin','Kalimantan Selatan'),
('3206','Kabupaten Tasikmalaya','Jawa Barat'),
('1509','Kabupaten Tebo','Jambi'),
('3328','Kabupaten Tegal','Jawa Tengah'),
('9206','Kabupaten Teluk Bintuni','Papua Barat'),
('9207','Kabupaten Teluk Wondama','Papua Barat'),
('3323','Kabupaten Temanggung','Jawa Tengah'),
('5302','Kabupaten Timor Tengah Selatan','Nusa Tenggara Timur'),
('5303','Kabupaten Timor Tengah Utara','Nusa Tenggara Timur'),
('1212','Kabupaten Toba','Sumatera Utara'),
('7209','Kabupaten Tojo Una Una','Sulawesi Tengah'),
('7204','Kabupaten Toli-Toli','Sulawesi Tengah'),
('9504','Kabupaten Tolikara','Papua Pegunungan'),
('7326','Kabupaten Toraja Utara','Sulawesi Selatan'),
('3503','Kabupaten Trenggalek','Jawa Timur'),
('3523','Kabupaten Tuban','Jawa Timur'),
('1805','Kabupaten Tulang Bawang','Lampung'),
('1812','Kabupaten Tulang Bawang Barat','Lampung'),
('3504','Kabupaten Tulungagung','Jawa Timur'),
('7313','Kabupaten Wajo','Sulawesi Selatan'),
('7407','Kabupaten Wakatobi','Sulawesi Tenggara'),
('9115','Kabupaten Waropen','Papua'),
('1808','Kabupaten Way Kanan','Lampung'),
('3312','Kabupaten Wonogiri','Jawa Tengah'),
('3307','Kabupaten Wonosobo','Jawa Tengah'),
('9503','Kabupaten Yahukimo','Papua Pegunungan'),
('9506','Kabupaten Yalimo','Papua Pegunungan'),
('3173','Kota Administrasi Jakarta Barat','Daerah Khusus Ibukota Jakarta'),
('3171','Kota Administrasi Jakarta Pusat','Daerah Khusus Ibukota Jakarta'),
('3174','Kota Administrasi Jakarta Selatan','Daerah Khusus Ibukota Jakarta'),
('3175','Kota Administrasi Jakarta Timur','Daerah Khusus Ibukota Jakarta'),
('3172','Kota Administrasi Jakarta Utara','Daerah Khusus Ibukota Jakarta'),
('8171','Kota Ambon','Maluku'),
('6471','Kota Balikpapan','Kalimantan Timur'),
('1171','Kota Banda Aceh','Aceh'),
('1871','Kota Bandar Lampung','Lampung'),
('3273','Kota Bandung','Jawa Barat'),
('3279','Kota Banjar','Jawa Barat'),
('6372','Kota Banjarbaru','Kalimantan Selatan'),
('6371','Kota Banjarmasin','Kalimantan Selatan'),
('2171','Kota Batam','Kepulauan Riau'),
('3579','Kota Batu','Jawa Timur'),
('7472','Kota Bau Bau','Sulawesi Tenggara'),
('3275','Kota Bekasi','Jawa Barat'),
('1771','Kota Bengkulu','Bengkulu'),
('5272','Kota Bima','Nusa Tenggara Barat'),
('1275','Kota Binjai','Sumatera Utara'),
('7172','Kota Bitung','Sulawesi Utara'),
('3572','Kota Blitar','Jawa Timur'),
('3271','Kota Bogor','Jawa Barat'),
('6474','Kota Bontang','Kalimantan Timur'),
('1375','Kota Bukittinggi','Sumatera Barat'),
('3672','Kota Cilegon','Banten'),
('3277','Kota Cimahi','Jawa Barat'),
('3274','Kota Cirebon','Jawa Barat'),
('5171','Kota Denpasar','Bali'),
('3276','Kota Depok','Jawa Barat'),
('1472','Kota Dumai','Riau'),
('7571','Kota Gorontalo','Gorontalo'),
('1278','Kota Gunungsitoli','Sumatera Utara'),
('1571','Kota Jambi','Jambi'),
('9171','Kota Jayapura','Papua'),
('3571','Kota Kediri','Jawa Timur'),
('7471','Kota Kendari','Sulawesi Tenggara'),
('7174','Kota Kotamobagu','Sulawesi Utara'),
('5371','Kota Kupang','Nusa Tenggara Timur'),
('1174','Kota Langsa','Aceh'),
('1173','Kota Lhokseumawe','Aceh'),
('1673','Kota Lubuk Linggau','Sumatera Selatan'),
('3577','Kota Madiun','Jawa Timur'),
('3371','Kota Magelang','Jawa Tengah'),
('7371','Kota Makassar','Sulawesi Selatan'),
('3573','Kota Malang','Jawa Timur'),
('7171','Kota Manado','Sulawesi Utara'),
('5271','Kota Mataram','Nusa Tenggara Barat'),
('1271','Kota Medan','Sumatera Utara'),
('1872','Kota Metro','Lampung'),
('3576','Kota Mojokerto','Jawa Timur'),
('1371','Kota Padang','Sumatera Barat'),
('1374','Kota Padang Panjang','Sumatera Barat'),
('1277','Kota Padangsidimpuan','Sumatera Utara'),
('1672','Kota Pagar Alam','Sumatera Selatan'),
('6271','Kota Palangkaraya','Kalimantan Tengah'),
('1671','Kota Palembang','Sumatera Selatan'),
('7373','Kota Palopo','Sulawesi Selatan'),
('7271','Kota Palu','Sulawesi Tengah'),
('1971','Kota Pangkal Pinang','Kepulauan Bangka Belitung'),
('7372','Kota Parepare','Sulawesi Selatan'),
('1377','Kota Pariaman','Sumatera Barat'),
('3575','Kota Pasuruan','Jawa Timur'),
('1376','Kota Payakumbuh','Sumatera Barat'),
('3375','Kota Pekalongan','Jawa Tengah'),
('1471','Kota Pekanbaru','Riau'),
('1272','Kota Pematangsiantar','Sumatera Utara'),
('6171','Kota Pontianak','Kalimantan Barat'),
('1674','Kota Prabumulih','Sumatera Selatan'),
('3574','Kota Probolinggo','Jawa Timur'),
('1172','Kota Sabang','Aceh'),
('3373','Kota Salatiga','Jawa Tengah'),
('6472','Kota Samarinda','Kalimantan Timur'),
('1373','Kota Sawahlunto','Sumatera Barat'),
('3374','Kota Semarang','Jawa Tengah'),
('3673','Kota Serang','Banten'),
('1273','Kota Sibolga','Sumatera Utara'),
('6172','Kota Singkawang','Kalimantan Barat'),
('1372','Kota Solok','Sumatera Barat'),
('9671','Kota Sorong','Papua Barat Daya'),
('1175','Kota Subulussalam','Aceh'),
('3272','Kota Sukabumi','Jawa Barat'),
('1572','Kota Sungai Penuh','Jambi'),
('3578','Kota Surabaya','Jawa Timur'),
('3372','Kota Surakarta','Jawa Tengah'),
('3671','Kota Tangerang','Banten'),
('3674','Kota Tangerang Selatan','Banten'),
('2172','Kota Tanjung Pinang','Kepulauan Riau'),
('1274','Kota Tanjungbalai','Sumatera Utara'),
('6571','Kota Tarakan','Kalimantan Utara'),
('3278','Kota Tasikmalaya','Jawa Barat'),
('1276','Kota Tebing Tinggi','Sumatera Utara'),
('3376','Kota Tegal','Jawa Tengah'),
('8271','Kota Ternate','Maluku Utara'),
('8272','Kota Tidore Kepulauan','Maluku Utara'),
('7173','Kota Tomohon','Sulawesi Utara'),
('8172','Kota Tual','Maluku'),
('3471','Kota Yogyakarta','Daerah Istimewa Yogyakarta');

create table public.registration_settings (
  id smallint primary key check (id=1),
  registration_open boolean not null default false
);
insert into public.registration_settings(id,registration_open) values(1,false);
alter table public.registration_settings enable row level security;
revoke all on public.registration_settings from public, anon, authenticated;
grant select on public.registration_settings to anon, authenticated, service_role;
grant update(registration_open) on public.registration_settings to authenticated, service_role;
create policy "Read registration status" on public.registration_settings for select to anon, authenticated using (true);
create policy "Admins change registration status" on public.registration_settings for update to authenticated
  using (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())))
  with check (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));

create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  registration_no bigint generated always as identity (start with 9),
  registration_code text generated always as ('MDK-' || lpad(registration_no::text,greatest(6,length(registration_no::text)),'0')) stored unique,
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  origin_city_id text not null references public.registration_cities(id),
  email text not null check (char_length(email) between 3 and 254 and email=lower(email)),
  whatsapp text not null check (whatsapp ~ '^\+[0-9]{8,15}$'),
  instagram text not null check (char_length(btrim(instagram)) between 1 and 100),
  tiktok text check (char_length(tiktok)<=200),
  destination text not null check (destination in ('Semarang','Solo','Surabaya')),
  duration text not null check (duration in ('lt1','1to3','gt3')),
  condition text not null check (char_length(btrim(condition)) between 1 and 300),
  quote text not null check (char_length(btrim(quote)) between 1 and 100),
  story text not null check (char_length(btrim(story)) between 1 and 1000),
  profile_path text not null unique,
  proof_path text not null unique,
  consent_data boolean not null check (consent_data),
  consent_public boolean not null default false,
  consent_version text not null default '2027-v1',
  review_status text not null default 'pending' check (review_status in ('pending','verified','rejected')),
  selection_status text not null default 'pending' check (selection_status in ('pending','selected','not_selected')),
  created_at timestamptz not null default now()
);
comment on table public.registrations is 'Private registration PII. Access only for explicit Moodik admins and server-side submission function.';
create unique index registrations_email_unique on public.registrations (email);
create index registrations_created_idx on public.registrations (created_at desc);
create index registrations_review_idx on public.registrations (review_status,created_at desc);
create index registrations_origin_idx on public.registrations (origin_city_id);
alter table public.registrations enable row level security;
revoke all on public.registrations from public, anon, authenticated;
grant select on public.registrations to authenticated, service_role;
grant insert,update,delete on public.registrations to service_role;
grant update(review_status,selection_status) on public.registrations to authenticated;
grant usage,select on sequence public.registrations_registration_no_seq to service_role;
create policy "Admins read applicants" on public.registrations for select to authenticated
  using (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Admins review applicants" on public.registrations for update to authenticated
  using (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())))
  with check (exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));

-- Race-safe rate limiting; only the Edge Function can execute.
create table public.registration_attempts (
  id bigint generated always as identity primary key,
  fingerprint text not null,
  attempted_at timestamptz not null default now()
);
create index registration_attempts_lookup_idx on public.registration_attempts(fingerprint,attempted_at desc);
create index registration_attempts_expiry_idx on public.registration_attempts(attempted_at);
alter table public.registration_attempts enable row level security;
revoke all on public.registration_attempts from public, anon, authenticated;
grant select,insert,delete on public.registration_attempts to service_role;
grant usage,select on sequence public.registration_attempts_id_seq to service_role;
create function public.reserve_registration_attempt(p_fingerprint text) returns boolean
language plpgsql security invoker set search_path='' as $$
begin
  if p_fingerprint !~ '^[a-f0-9]{64}$' then return false; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_fingerprint,0));
  delete from public.registration_attempts where attempted_at<now()-interval '1 day';
  if (select count(*) from public.registration_attempts where fingerprint=p_fingerprint and attempted_at>now()-interval '15 minutes')>=8 then
    return false;
  end if;
  insert into public.registration_attempts(fingerprint) values(p_fingerprint);
  return true;
end;
$$;
revoke all on function public.reserve_registration_attempt(text) from public,anon,authenticated;
grant execute on function public.reserve_registration_attempt(text) to service_role;

create function public.check_registration_open() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  if not exists (select 1 from public.registration_settings where id=1 and registration_open) then
    raise exception 'REGISTRATION_CLOSED';
  end if;
  return new;
end;
$$;
revoke all on function public.check_registration_open() from public,anon,authenticated;
create trigger registration_open_guard before insert on public.registrations
  for each row execute function public.check_registration_open();

-- Public stories store only explicitly consented public fields.
alter table public.stories add column duration text check(duration in ('lt1','1to3','gt3'));
alter table public.stories add column profile_path text;
alter table public.stories add column registration_id uuid unique references public.registrations(id) on delete restrict;
grant select(duration,profile_path) on public.stories to anon,authenticated;
grant select(registration_id) on public.stories to authenticated;
grant insert(duration,profile_path,registration_id) on public.stories to authenticated;
grant update(duration,profile_path,registration_id) on public.stories to authenticated;

create function public.guard_story_publication() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  if new.registration_id is null then
    if length(new.id)>9 or new.profile_path is not null then
      raise exception 'Reserved registration story fields';
    end if;
  else
    if not exists(select 1 from public.registrations r
        where r.id=new.registration_id and r.registration_code=new.id
        and r.profile_path=new.profile_path
        and (not new.published or (r.review_status='verified' and r.consent_public))) then
      raise exception 'Story is not verified or consented';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function public.guard_story_publication() from public,anon,authenticated;
create trigger story_publication_guard before insert or update on public.stories for each row execute function public.guard_story_publication();

create function public.hide_unverified_story() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  if new.review_status<>'verified' or not new.consent_public then
    update public.stories set published=false where registration_id=new.id and published;
  end if;
  return new;
end;
$$;
revoke all on function public.hide_unverified_story() from public,anon,authenticated;
create trigger hide_unverified_story after update of review_status,consent_public on public.registrations
  for each row execute function public.hide_unverified_story();

create function public.publish_registration(p_id uuid,p_publish boolean) returns void
language plpgsql security invoker set search_path='' as $$
declare r public.registrations;
begin
  if not exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())) then raise exception 'Forbidden'; end if;
  select * into r from public.registrations where id=p_id for update;
  if not found then raise exception 'Registration not found'; end if;
  if not p_publish then
    update public.stories set published=false where registration_id=r.id;
    return;
  end if;
  if r.review_status<>'verified' or not r.consent_public then raise exception 'Review and consent required'; end if;
  insert into public.stories(id,name,destination,message,story,photo_url,sort_order,published,is_demo,duration,profile_path,registration_id)
  values(r.registration_code,r.full_name,r.destination,r.quote,r.story,'/api/story-photo/'||r.registration_code,0,true,false,r.duration,r.profile_path,r.id)
  on conflict(registration_id) do update set published=true;
end;
$$;
revoke all on function public.publish_registration(uuid,boolean) from public,anon;
grant execute on function public.publish_registration(uuid,boolean) to authenticated;

-- Private bucket; approved profile objects only become readable when their story is published.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('moodik-registration-files','moodik-registration-files',false,5242880,array['image/jpeg','image/png','image/webp']);
create policy "Admin reads registration files" on storage.objects for select to authenticated
using(bucket_id='moodik-registration-files' and exists(select 1 from public.admin_users a where a.user_id=(select auth.uid())));
create policy "Approved public profile only" on storage.objects for select to anon,authenticated
using(bucket_id='moodik-registration-files' and exists(select 1 from public.stories s where s.published and s.profile_path=storage.objects.name));
