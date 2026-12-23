# MOODIK — Apa Kabarmu?

Landing page program pulang gratis Kacamatamoo (fase 1, data fiktif).

    npm install
    npm run dev

- `components/`: Orbit, StoryCarousel, Modal, Avatar, Landing
- `lib/stories.ts`: satu-satunya sumber data; titik integrasi Supabase
- `types/story.ts`: bentuk data cerita (acuan kolom tabel nanti)
- `app/globals.css`: warna brand dan pola wajik/halftone

Foto: isi `photoUrl` pada data; jika `null`, tampil siluet.
